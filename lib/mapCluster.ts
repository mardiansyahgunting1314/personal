import { PLACES, project, type MapFrameKey, type PlaceKey } from "@/content/places";

/** One pin: a place, or several places too close to tell apart at the current width. */
export type Spot = { keys: PlaceKey[]; x: number; y: number; count: number };

/** Pins closer than this (in screen pixels) merge, so they never overlap. */
export const PIN_GAP = 30;

/**
 * Greedy clustering in screen space, busiest place first; a merged pin sits at its photos' centre.
 * `scale` = rendered width ÷ frame width, so the same places split apart on a wide screen.
 */
export function cluster(frame: MapFrameKey, counts: Map<PlaceKey, number>, scale: number): Spot[] {
  const spots: Spot[] = [];
  const keys = [...counts.keys()].filter((k) => PLACES[k].frame === frame).sort((a, b) => counts.get(b)! - counts.get(a)! || a.localeCompare(b));
  for (const key of keys) {
    const { x, y } = project(key);
    const n = counts.get(key)!;
    const near = spots.find((s) => Math.hypot(s.x - x, s.y - y) * scale < PIN_GAP);
    if (near) {
      near.x = (near.x * near.count + x * n) / (near.count + n);
      near.y = (near.y * near.count + y * n) / (near.count + n);
      near.count += n;
      near.keys.push(key);
    } else spots.push({ keys: [key], x, y, count: n });
  }
  return spots;
}
