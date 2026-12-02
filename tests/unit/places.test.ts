import { describe, expect, test } from "vitest";
import { getSite } from "@/content";
import { equatorY, MAP, PHOTO_PLACES, PLACES, project, type PlaceKey } from "@/content/places";
import { PHOTO_KEYS } from "@/content/shared";
import { cluster, PIN_GAP } from "@/lib/mapCluster";
import { photoCount, placeLabel } from "@/lib/place";

const counts = () => {
  const m = new Map<PlaceKey, number>();
  for (const k of Object.values(PHOTO_PLACES)) m.set(k, (m.get(k) ?? 0) + 1);
  return m;
};

describe("places", () => {
  test("every field photo has a place, and every place has a photo", () => {
    expect(Object.keys(PHOTO_PLACES).sort()).toEqual([...PHOTO_KEYS].sort());
    expect(new Set(Object.values(PHOTO_PLACES))).toEqual(new Set(Object.keys(PLACES)));
  });

  test("photos per place, as given by the user", () => {
    expect(Object.fromEntries(counts())).toEqual({
      kampala: 1, denpasar: 1, kintamani: 3, kolar: 1, bengaluru: 1, "bandar-lampung": 2,
      "palangka-raya": 2, "gunung-mas": 5, sampit: 1, balikpapan: 1, maumere: 1, bali: 1,
    });
  });

  test("every place lands inside its own map, on land-sized coordinates", () => {
    for (const key of Object.keys(PLACES) as PlaceKey[]) {
      const { frame, x, y } = project(key);
      expect(x, key).toBeGreaterThan(0);
      expect(x, key).toBeLessThan(MAP[frame].width);
      expect(y, key).toBeGreaterThan(0);
      expect(y, key).toBeLessThan(MAP[frame].height);
    }
  });

  test("Indonesia is the highlighted country of the main map; insets show India and Uganda", () => {
    expect(MAP.main.land.filter((l) => l.home).map((l) => l.name)).toEqual(["Indonesia"]);
    expect(MAP.india.land.map((l) => l.name)).toEqual(["India"]);
    expect(MAP.uganda.land.map((l) => l.name)).toEqual(["Uganda"]);
    expect(equatorY("main")).not.toBeNull(); // Indonesia straddles the equator
    expect(equatorY("india")).toBeNull();
  });

  test("every outline has its own id (they are React keys)", () => {
    for (const frame of Object.values(MAP)) {
      const ids = frame.land.map((l) => l.id);
      ids.forEach((id) => expect(typeof id).toBe("string"));
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  test("pins split on a wide map and merge on a narrow one, never overlapping", () => {
    const wide = cluster("main", counts(), 1);
    const narrow = cluster("main", counts(), 0.34);
    expect(wide.length).toBeGreaterThan(narrow.length);
    for (const spots of [wide, narrow]) {
      expect(spots.reduce((s, x) => s + x.count, 0)).toBe(17); // every Indonesian photo (20 minus India and Uganda), once
      for (const a of spots) for (const b of spots) if (a !== b) expect(Math.hypot(a.x - b.x, a.y - b.y) * (spots === wide ? 1 : 0.34)).toBeGreaterThanOrEqual(PIN_GAP * 0.5);
    }
    // the three Bali places are a few kilometres apart: one pin even on a wide map
    expect(wide.find((s) => s.keys.includes("kintamani"))!.keys.sort()).toEqual(["bali", "denpasar", "kintamani"]);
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
