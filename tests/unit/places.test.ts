import { existsSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { getSite } from "@/content";
import { COUNTRY_LABELS, LAND, PHOTO_PLACES, placePoint, PLACES, toWorld, WORLD, type PlaceKey } from "@/content/places";
import { PHOTO_KEYS } from "@/content/shared";
import { cluster, splitZoom } from "@/lib/mapView";
import { photoCount, placeLabel } from "@/lib/place";

const inside = (p: { x: number; y: number }) => p.x > WORLD.x0 && p.x < WORLD.x1 && p.y > WORLD.y0 && p.y < WORLD.y1;
const pins = () => {
  const m = new Map<PlaceKey, number>();
  for (const k of Object.values(PHOTO_PLACES)) m.set(k, (m.get(k) ?? 0) + 1);
  return [...m].map(([key, count]) => ({ key, count, point: placePoint(key) }));
};

describe("places", () => {
  test("every field photo has a place, and every place has a photo", () => {
    expect(Object.keys(PHOTO_PLACES).sort()).toEqual([...PHOTO_KEYS].sort());
    expect(new Set(Object.values(PHOTO_PLACES))).toEqual(new Set(Object.keys(PLACES)));
  });

  test("photos per place, as given by the user", () => {
    expect(Object.fromEntries(pins().map((p) => [p.key, p.count]))).toEqual({
      denpasar: 3, kintamani: 2, bengaluru: 7, "bandar-lampung": 2,
      "palangka-raya": 3, "gunung-mas": 5, malahoi: 2, sampit: 4, balikpapan: 1, maumere: 1, ojang: 1, changi: 1, palembang: 1, medan: 1, malang: 1, morowali: 2, manado: 1, makassar: 1, bali: 2, solok: 1, sekincau: 4, "batu-brak": 2, yogyakarta: 1,
      jakarta: 1, "samboja-lestari": 3, cimaung: 6, flores: 1,
    });
  });

  test("every place and country label lies inside the drawable world", () => {
    for (const key of Object.keys(PLACES) as PlaceKey[]) expect(inside(placePoint(key)), key).toBe(true);
    for (const [c, p] of Object.entries(COUNTRY_LABELS)) expect(inside(p), c).toBe(true);
  });

  test("Web Mercator: the equator is y = 0, north is up, and degrees of longitude are 10 units", () => {
    expect(toWorld(0, 100).x).toBe(1000);
    expect(toWorld(0, 100).y).toBeCloseTo(0, 9);
    expect(toWorld(10, 0).y).toBeLessThan(0);
    expect(toWorld(-10, 0).y).toBeCloseTo(-toWorld(10, 0).y);
  });

  test("outlines: Indonesia and India are highlighted and have close-up detail; ids are unique", () => {
    expect(LAND.filter((l) => l.home).map((l) => l.name).sort()).toEqual(["India", "Indonesia"]);
    for (const l of LAND.filter((x) => x.home)) expect(l.hi && l.hi.length > l.lo.length, l.name).toBe(true);
    const ids = LAND.map((l) => l.id);
    ids.forEach((id) => expect(typeof id).toBe("string"));
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("pins merge when zoomed out and split when zoomed in; every photo is counted once", () => {
    const far = cluster(pins(), 0.3, 54);
    const near = cluster(pins(), 8, 54);
    expect(far.length).toBeLessThan(near.length);
    for (const g of [far, near]) expect(g.reduce((s, x) => s + x.count, 0)).toBe(60);
    // Gunung Mas and Palangka Raya are ~120 km apart: one pin at a glance, two once zoomed in
    expect(cluster(pins(), 1, 54).find((g) => g.keys.includes("gunung-mas"))!.keys).toContain("palangka-raya");
    const k = splitZoom([placePoint("gunung-mas"), placePoint("palangka-raya")], 54);
    expect(cluster(pins(), k, 54).find((g) => g.keys.includes("gunung-mas"))!.keys).not.toContain("palangka-raya");
  });

  test("thumbnails exist for every photo pin", () => {
    for (const a of getSite("en").artifacts) expect(existsSync(`public${a.thumb.replace(/^\/personal/, "")}`), a.thumb).toBe(true);
  });

  test("labels and counts read naturally in each language", () => {
    const [en, id, zh] = (["en", "id", "zh"] as const).map(getSite);
    const gm = (s: typeof en) => s.artifacts.find((a) => a.place.key === "gunung-mas")!.place;
    expect(placeLabel(gm(en), "en")).toBe("Gunung Mas, Central Kalimantan");
    expect(placeLabel(gm(id), "id")).toBe("Gunung Mas, Kalimantan Tengah");
    expect(placeLabel(gm(zh), "zh")).toBe("Gunung Mas，中加里曼丹");
    expect(photoCount(en.ui.map, 1)).toBe("1 photo");
    expect(photoCount(en.ui.map, 5)).toBe("5 photos");
    expect(photoCount(id.ui.map, 5)).toBe("5 foto");
  });
});
