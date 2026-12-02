import { expect, test } from "vitest";
import { WORLD } from "@/content/places";
import { boundsOf, clampView, easeInOut, fit, flight, placeAt, toScreen, toWorld, zoomAround } from "@/lib/mapView";

const s = { w: 1000, h: 600 };
const close = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  expect(a.x).toBeCloseTo(b.x, 6);
  expect(a.y).toBeCloseTo(b.y, 6);
};

test("screen and world coordinates are inverses", () => {
  const v = { x: 1100, y: 40, k: 2.5 };
  const p = { x: 1234, y: -56 };
  close(toWorld(toScreen(p, v, s), v, s), p);
});

test("fit puts every point inside the padded viewport", () => {
  const pts = [{ x: 326, y: -3 }, { x: 1222, y: 87 }, { x: 776, y: -132 }];
  const pad = { top: 80, right: 60, bottom: 40, left: 50 };
  const v = fit(boundsOf(pts), s, pad);
  for (const p of pts) {
    const q = toScreen(p, v, s);
    expect(q.x).toBeGreaterThanOrEqual(pad.left - 1e-6);
    expect(q.x).toBeLessThanOrEqual(s.w - pad.right + 1e-6);
    expect(q.y).toBeGreaterThanOrEqual(pad.top - 1e-6);
    expect(q.y).toBeLessThanOrEqual(s.h - pad.bottom + 1e-6);
  }
});

test("zooming keeps the point under the cursor in place", () => {
  const v = { x: 1100, y: 40, k: 2 };
  const cursor = { x: 730, y: 210 };
  const before = toWorld(cursor, v, s);
  close(toWorld(cursor, zoomAround(v, 3, cursor, s), s), before);
});

test("placeAt puts a world point exactly where asked", () => {
  const p = { x: 1152, y: 86 };
  close(toScreen(p, placeAt(p, { x: 500, y: 480 }, 4, s), s), { x: 500, y: 480 });
});

test("the camera never leaves the world or the zoom range", () => {
  const v = clampView({ x: -9999, y: 9999, k: 99 }, s, WORLD, 0.5, 18);
  expect(v.k).toBe(18);
  expect(toWorld({ x: 0, y: 0 }, v, s).x).toBeGreaterThanOrEqual(WORLD.x0 - 1e-6);
  expect(toWorld({ x: s.w, y: s.h }, v, s).y).toBeLessThanOrEqual(WORLD.y1 + 1e-6);
});

test("a flight starts and ends on the two views, and long trips zoom out on the way", () => {
  const a: [number, number, number] = [1150, 80, 400];
  const b: [number, number, number] = [326, 0, 400];
  const f = flight(a, b);
  f.at(0).forEach((v, i) => expect(v).toBeCloseTo(a[i], 6));
  f.at(1).forEach((v, i) => expect(v).toBeCloseTo(b[i], 6));
  expect(f.at(0.5)[2]).toBeGreaterThan(400);
  expect(f.duration).toBeGreaterThan(0);
  expect(easeInOut(0)).toBe(0);
  expect(easeInOut(1)).toBe(1);
});
