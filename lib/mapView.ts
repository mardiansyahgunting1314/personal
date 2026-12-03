import type { Bounds, Point } from "@/content/places";

/** The camera: the world point at the centre of the viewport, and `k` screen pixels per world unit. */
export type View = { x: number; y: number; k: number };
export type Size = { w: number; h: number };
export type Pad = { top: number; right: number; bottom: number; left: number };

export const toScreen = (p: Point, v: View, s: Size): Point => ({ x: (p.x - v.x) * v.k + s.w / 2, y: (p.y - v.y) * v.k + s.h / 2 });
export const toWorld = (p: Point, v: View, s: Size): Point => ({ x: (p.x - s.w / 2) / v.k + v.x, y: (p.y - s.h / 2) / v.k + v.y });

/** Thousandths of a world unit are far below a pixel; rounding keeps the server's and the browser's text identical. */
const r3 = (n: number) => Math.round(n * 1000) / 1000;
/** The SVG viewBox that shows exactly what the camera sees. */
export const viewBox = (v: View, s: Size) => `${r3(v.x - s.w / 2 / v.k)} ${r3(v.y - s.h / 2 / v.k)} ${r3(s.w / v.k)} ${r3(s.h / v.k)}`;

/**
 * Where a photo card goes next to its pin (whose tip is at `pin`): above it, else below it,
 * else beside it (right, or left near the right edge). Always fully inside the stage.
 */
export function placeCard(at: Point, card: Size, s: Size, pin: Size, gap = 14, margin = 12): { left: number; top: number } {
  const within = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  const centred = within(at.x - card.w / 2, margin, s.w - card.w - margin);
  const above = at.y - pin.h - gap - card.h;
  if (above >= margin) return { left: centred, top: above };
  if (at.y + gap + card.h <= s.h - margin) return { left: centred, top: at.y + gap };
  const right = at.x + pin.w / 2 + gap;
  const left = right + card.w <= s.w - margin ? right : within(at.x - pin.w / 2 - gap - card.w, margin, s.w - card.w - margin);
  return { left, top: within(at.y - pin.h / 2 - card.h / 2, margin, s.h - card.h - margin) };
}

export function boundsOf(points: Point[]): Bounds {
  return {
    x0: Math.min(...points.map((p) => p.x)),
    y0: Math.min(...points.map((p) => p.y)),
    x1: Math.max(...points.map((p) => p.x)),
    y1: Math.max(...points.map((p) => p.y)),
  };
}

/** The view that shows all of `b` inside the padded part of the viewport (pins rise above their place: pad the top more). */
export function fit(b: Bounds, s: Size, pad: Pad, kMax = Infinity): View {
  const w = Math.max(b.x1 - b.x0, 1e-6);
  const h = Math.max(b.y1 - b.y0, 1e-6);
  const k = Math.min((s.w - pad.left - pad.right) / w, (s.h - pad.top - pad.bottom) / h, kMax);
  return { x: (b.x0 + b.x1) / 2 - (pad.left - pad.right) / 2 / k, y: (b.y0 + b.y1) / 2 - (pad.top - pad.bottom) / 2 / k, k };
}

/** Keeps the zoom in range and the viewport inside the world (centred when the world is smaller than the viewport). */
export function clampView(v: View, s: Size, world: Bounds, kMin: number, kMax: number): View {
  const k = Math.min(kMax, Math.max(kMin, v.k));
  const axis = (c: number, lo: number, hi: number, half: number) => (hi - lo <= 2 * half ? (lo + hi) / 2 : Math.min(hi - half, Math.max(lo + half, c)));
  return { k, x: axis(v.x, world.x0, world.x1, s.w / 2 / k), y: axis(v.y, world.y0, world.y1, s.h / 2 / k) };
}

/** Zooms by `factor` keeping the world point under screen point `p` where it is (cursor / pinch zoom). */
export function zoomAround(v: View, factor: number, p: Point, s: Size): View {
  const w = toWorld(p, v, s);
  const k = v.k * factor;
  return { k, x: w.x - (p.x - s.w / 2) / k, y: w.y - (p.y - s.h / 2) / k };
}

/** The camera centre that puts world point `p` at screen point `at`, at zoom `k`. */
export const placeAt = (p: Point, at: Point, k: number, s: Size): View => ({ k, x: p.x - (at.x - s.w / 2) / k, y: p.y - (at.y - s.h / 2) / k });

/**
 * Smooth zoom-and-pan between two views, after van Wijk & Nuij, "Smooth and efficient zooming and panning"
 * (the same maths as d3.interpolateZoom): long trips zoom out, travel, and zoom back in.
 * Views are [centre x, centre y, visible width in world units]; `duration` is in ms.
 */
export function flight(a: [number, number, number], b: [number, number, number]) {
  const rho = Math.SQRT2;
  const [ux0, uy0, w0] = a;
  const [ux1, uy1, w1] = b;
  const dx = ux1 - ux0;
  const dy = uy1 - uy0;
  const d2 = dx * dx + dy * dy;
  let S: number;
  let at: (t: number) => [number, number, number];
  if (d2 < 1e-12) {
    S = Math.log(w1 / w0) / rho;
    at = (t) => [ux0 + t * dx, uy0 + t * dy, w0 * Math.exp(rho * t * S)];
  } else {
    const d1 = Math.sqrt(d2);
    const b0 = (w1 * w1 - w0 * w0 + rho ** 4 * d2) / (2 * w0 * rho ** 2 * d1);
    const b1 = (w1 * w1 - w0 * w0 - rho ** 4 * d2) / (2 * w1 * rho ** 2 * d1);
    const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0);
    const r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
    S = (r1 - r0) / rho;
    at = (t) => {
      const s = t * S;
      const u = (w0 / (rho ** 2 * d1)) * (Math.cosh(r0) * Math.tanh(rho * s + r0) - Math.sinh(r0));
      return [ux0 + u * dx, uy0 + u * dy, (w0 * Math.cosh(r0)) / Math.cosh(rho * s + r0)];
    };
  }
  return { at, duration: Math.abs(S) * 1000 };
}

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** A pin on screen: one place, or several too close to tell apart at this zoom. */
export type Group<K extends string> = { keys: K[]; point: Point; count: number };

/**
 * Greedy clustering in screen space, busiest place first: places whose pins would sit closer than
 * `gap` pixels share one pin, placed at their photos' centre.
 */
export function cluster<K extends string>(places: { key: K; point: Point; count: number }[], k: number, gap: number): Group<K>[] {
  const groups: Group<K>[] = [];
  const order = [...places].sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
  for (const p of order) {
    const near = groups.find((g) => Math.hypot(g.point.x - p.point.x, g.point.y - p.point.y) * k < gap);
    if (near) {
      near.point = { x: (near.point.x * near.count + p.point.x * p.count) / (near.count + p.count), y: (near.point.y * near.count + p.point.y * p.count) / (near.count + p.count) };
      near.count += p.count;
      near.keys.push(p.key);
    } else groups.push({ keys: [p.key], point: p.point, count: p.count });
  }
  return groups;
}

/** The zoom at which these places' pins would stand apart (Infinity for places on the same spot). */
export function splitZoom(points: Point[], gap: number): number {
  let min = Infinity;
  for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) min = Math.min(min, Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y));
  return min === Infinity ? 0 : (gap * 1.15) / Math.max(min, 1e-9);
}
