// One-off: turns Natural Earth country outlines (public domain, via the world-atlas package)
// into small, pre-projected SVG paths for the photo map, written to content/map.json.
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

/**
 * A frame is an equirectangular view, corrected for latitude so shapes keep their proportions:
 *   x = (lon − west) · kx,  y = (north − lat) · ky,  kx = ky · cos(mid-latitude)
 * `home` countries are drawn solid, the rest faint (context only).
 */
const FRAMES = {
  // all of Indonesia, with a little of its neighbours for context
  main: { west: 94.6, east: 141.4, south: -11.4, north: 6.6, width: 1000, home: ["360"], others: true, tolerance: 0.45, minArea: 1.2 },
  india: { country: "356", width: 300, pad: 0.6, home: ["356"], others: false, tolerance: 0.5, minArea: 3 },
  uganda: { country: "800", width: 300, pad: 0.25, home: ["800"], others: false, tolerance: 0.5, minArea: 3 },
};

const rings = (f) => (f.geometry.type === "Polygon" ? f.geometry.coordinates : f.geometry.coordinates.flat());

function bounds(points) {
  let w = Infinity, e = -Infinity, s = Infinity, n = -Infinity;
  for (const [lon, lat] of points) {
    w = Math.min(w, lon); e = Math.max(e, lon); s = Math.min(s, lat); n = Math.max(n, lat);
  }
  return { w, e, s, n };
}

/** Douglas–Peucker on an open polyline of projected points. */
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
const r1 = (v) => Math.round(v * 10) / 10;

const out = {};
for (const [name, f] of Object.entries(FRAMES)) {
  let { west, east, south, north } = f;
  if (f.country) {
    const b = bounds(rings(countries.find((c) => c.id === f.country)).flat());
    west = b.w - f.pad; east = b.e + f.pad; south = b.s - f.pad; north = b.n + f.pad;
  }
  const kx = f.width / (east - west);
  const ky = kx / Math.cos((((north + south) / 2) * Math.PI) / 180);
  const height = Math.round((north - south) * ky);
  const margin = 12; // clamp far-away points just outside the frame: cheap clipping for filled shapes
  const project = ([lon, lat]) => [
    Math.min(f.width + margin, Math.max(-margin, (lon - west) * kx)),
    Math.min(height + margin, Math.max(-margin, (north - lat) * ky)),
  ];

  const land = [];
  for (const c of countries) {
    const home = f.home.includes(c.id);
    if (!home && !f.others) continue;
    const paths = [];
    for (const ring of rings(c)) {
      const b = bounds(ring);
      if (b.e < west || b.w > east || b.n < south || b.s > north) continue;
      // GeoJSON rings repeat the first point at the end; simplify the open ring, "Z" closes it again
      const pts = simplify(ring.slice(0, -1).map(project), f.tolerance);
      if (pts.length < 3 || area(pts) < f.minArea) continue;
      paths.push("M" + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L") + "Z");
    }
    // a few Natural Earth shapes (e.g. "Indian Ocean Ter.") have no ISO code: fall back to the name, so every id is set
    if (paths.length) land.push({ id: c.id ?? c.properties.name, name: c.properties.name, home, d: paths.join("") });
  }
  land.sort((a, b) => Number(a.home) - Number(b.home)); // context first, home country on top
  out[name] = { width: f.width, height, projection: { west, north, kx, ky }, land };
  console.log(`${name}: ${f.width}×${height}, ${land.length} countries, ${land.reduce((s, l) => s + l.d.length, 0)} chars`);
}

await writeFile("content/map.json", `${JSON.stringify(out)}\n`);
