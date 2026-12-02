// One-off: turns Natural Earth country outlines (public domain, via the world-atlas package)
// into small, pre-projected SVG paths for the interactive photo map, written to content/map.json.
//
//   npm install --no-save world-atlas@2.0.2 topojson-client@3.1.0
//   npm run map
//
// The packages are not project dependencies: only the generated content/map.json is committed.
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { feature } from "topojson-client";

const require = createRequire(import.meta.url);
const topo = JSON.parse(await readFile(require.resolve("world-atlas/countries-50m.json"), "utf8"));
const countries = feature(topo, topo.objects.countries).features;

/** The part of the world the map can show: East Africa to Papua. Keep in sync with WORLD in content/places.ts. */
const BOX = { west: 20, east: 155, south: -25, north: 40 };
/** Countries with photos: drawn tinted, and in two levels of detail. */
const HOME = ["360", "356", "800"]; // Indonesia, India, Uganda
/** World units: 10 per degree of longitude; y is Web Mercator, north up (same scale). */
const U = 10;
const mercY = (lat) => -Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * (180 / Math.PI) * U;
// Douglas–Peucker tolerance in world units: `lo` for the zoomed-out view, `hi` for close-ups of home countries;
// neighbours are only context, so they get the coarsest outline
const TOL = { context: 1.4, lo: 0.7, hi: 0.15 };
const MIN_AREA = { context: 12, lo: 2, hi: 0.08 };
// far-away points are clamped a little outside the box: cheap clipping for filled shapes
const PAD = 6;
const clamp = ([lon, lat]) => [Math.min(BOX.east + PAD, Math.max(BOX.west - PAD, lon)), Math.min(BOX.north + PAD, Math.max(BOX.south - PAD, lat))];
const project = (p) => {
  const [lon, lat] = clamp(p);
  return [lon * U, mercY(lat)];
};

const rings = (f) => (f.geometry.type === "Polygon" ? f.geometry.coordinates : f.geometry.coordinates.flat());
function bounds(points) {
  let w = Infinity, e = -Infinity, s = Infinity, n = -Infinity;
  for (const [lon, lat] of points) {
    w = Math.min(w, lon); e = Math.max(e, lon); s = Math.min(s, lat); n = Math.max(n, lat);
  }
  return { w, e, s, n };
}

/** Douglas–Peucker on an open polyline. */
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    let max = 0, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = pts[i];
      const d = len ? Math.abs(dy * px - dx * py + bx * ay - by * ax) / len : Math.hypot(px - ax, py - ay);
      if (d > max) { max = d; idx = i; }
    }
    if (max > tol) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const area = (pts) => Math.abs(pts.reduce((s, [x, y], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; return s + x * y2 - x2 * y; }, 0) / 2);
const r = (v) => Math.round(v * 10) / 10;

function path(c, lod) {
  const out = [];
  for (const ring of rings(c)) {
    const b = bounds(ring);
    if (b.e < BOX.west || b.w > BOX.east || b.n < BOX.south || b.s > BOX.north) continue;
    // GeoJSON rings repeat the first point at the end; simplify the open ring, "Z" closes it again
    const pts = simplify(ring.slice(0, -1).map(project), TOL[lod]);
    if (pts.length < 3 || area(pts) < MIN_AREA[lod]) continue;
    out.push("M" + pts.map(([x, y]) => `${r(x)} ${r(y)}`).join("L") + "Z");
  }
  return out.join("");
}

const land = [];
for (const c of countries) {
  const home = HOME.includes(c.id);
  const lo = path(c, home ? "lo" : "context");
  if (!lo) continue;
  // a few Natural Earth shapes (e.g. "Indian Ocean Ter.") have no ISO code: fall back to the name, so every id is set
  land.push({ id: c.id ?? c.properties.name, name: c.properties.name, home, lo, ...(home ? { hi: path(c, "hi") } : {}) });
}
land.sort((a, b) => Number(a.home) - Number(b.home) || a.name.localeCompare(b.name)); // context first, home countries on top

await writeFile("content/map.json", `${JSON.stringify({ units: U, land })}\n`);
const size = (k) => land.reduce((s, l) => s + (l[k]?.length ?? 0), 0);
console.log(`${land.length} countries · lo ${size("lo")} chars · hi ${size("hi")} chars`);
