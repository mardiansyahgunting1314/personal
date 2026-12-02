/**
 * Where the field photos were taken — language-free. Coordinates are town / regency level on purpose
 * (field sites and partners' villages are never pinned exactly). Names live in content/{en,id,zh}.ts.
 * Outlines come from content/map.json (`npm run map`).
 */
import mapData from "./map.json";

export type MapFrameKey = "main" | "india" | "uganda";
export type MapFrame = {
  width: number;
  height: number;
  projection: { west: number; north: number; kx: number; ky: number };
  land: { id: string; name: string; home: boolean; d: string }[];
};
export const MAP = mapData as Record<MapFrameKey, MapFrame>;

export const PLACES = {
  denpasar: { frame: "main", lat: -8.6705, lon: 115.2126 },
  kintamani: { frame: "main", lat: -8.2477, lon: 115.3301 },
  bali: { frame: "main", lat: -8.74, lon: 115.17 }, // the conference banner names the island only
  "bandar-lampung": { frame: "main", lat: -5.3971, lon: 105.2668 },
  "palangka-raya": { frame: "main", lat: -2.2161, lon: 113.9135 },
  "gunung-mas": { frame: "main", lat: -1.1101, lon: 113.8758 }, // Kuala Kurun, the regency seat
  sampit: { frame: "main", lat: -2.5333, lon: 112.95 },
  balikpapan: { frame: "main", lat: -1.2654, lon: 116.8312 },
  maumere: { frame: "main", lat: -8.6199, lon: 122.2111 },
  kolar: { frame: "india", lat: 13.1367, lon: 78.1292 },
  bengaluru: { frame: "india", lat: 12.9716, lon: 77.5946 },
  kampala: { frame: "uganda", lat: 0.3476, lon: 32.5825 },
} as const satisfies Record<string, { frame: MapFrameKey; lat: number; lon: number }>;
export type PlaceKey = keyof typeof PLACES;

/** Photo file name (see photoKey in shared.ts) → where it was taken. */
export const PHOTO_PLACES: Record<string, PlaceKey> = {
  "1767448192604": "kampala",
  "1767448015071": "denpasar",
  "1767470111411": "kintamani",
  "1776178418132": "kolar",
  "1776178632321": "bengaluru",
  "WhatsApp_Image_2026-07-15_at_12.21.00": "kintamani",
  "WhatsApp_Image_2026-07-15_at_12.21.01": "kintamani",
  "1767450272259": "bandar-lampung",
  "1767450462000": "bandar-lampung",
  "1767449744249": "palangka-raya",
  "1767449865596": "palangka-raya",
  "1767448633670": "gunung-mas",
  "1767449049378": "gunung-mas",
  "1767449198151": "gunung-mas",
  "1767449413255": "gunung-mas",
  "1767450018751": "gunung-mas",
  "1767450619913": "sampit",
  "1767470916699": "balikpapan",
  "1767470404965": "maumere",
  "1767469955052": "bali",
};

/** A place's position inside its frame, in the frame's own units (0…width, 0…height). */
export function project(key: PlaceKey): { frame: MapFrameKey; x: number; y: number } {
  const p = PLACES[key];
  const { west, north, kx, ky } = MAP[p.frame].projection;
  return { frame: p.frame, x: (p.lon - west) * kx, y: (north - p.lat) * ky };
}

/** Where the equator crosses a frame (y in frame units), or null if it does not. */
export function equatorY(frame: MapFrameKey): number | null {
  const { north, ky } = MAP[frame].projection;
  const y = north * ky;
  return y > 0 && y < MAP[frame].height ? y : null;
}
