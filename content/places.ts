/**
 * Where the field photos were taken — language-free. Coordinates are town / regency level on purpose
 * (field sites and partners' villages are never pinned exactly). Names live in content/{en,id,zh}.ts.
 * Country outlines come from content/map.json (`npm run map`).
 */
import mapData from "./map.json";

/** World units: 10 per degree of longitude; y is Web Mercator with north up, on the same scale. */
export const UNITS = mapData.units;
export const LAND = mapData.land as { id: string; name: string; home: boolean; lo: string; hi?: string }[];

export type Point = { x: number; y: number };
export type Bounds = { x0: number; y0: number; x1: number; y1: number };

/** Longitude / latitude → world units (Web Mercator). */
export function toWorld(lat: number, lon: number): Point {
  return { x: lon * UNITS, y: -Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * (180 / Math.PI) * UNITS };
}

/** What the map can pan across: East Africa to Papua (as drawn by scripts/map.mjs). */
export const WORLD: Bounds = (() => {
  const nw = toWorld(40, 20);
  const se = toWorld(-25, 155);
  return { x0: nw.x, y0: nw.y, x1: se.x, y1: se.y };
})();

export const PLACES = {
  denpasar: { lat: -8.6705, lon: 115.2126 },
  kintamani: { lat: -8.2477, lon: 115.3301 },
  bali: { lat: -8.74, lon: 115.17 }, // the conference banner names the island only
  "bandar-lampung": { lat: -5.3971, lon: 105.2668 },
  sekincau: { lat: -5.0808, lon: 104.3034 }, // West Lampung highlands
  yogyakarta: { lat: -7.7956, lon: 110.3695 },
  jakarta: { lat: -6.2088, lon: 106.8456 },
  "samboja-lestari": { lat: -1.0447, lon: 116.9844 }, // Kutai Kartanegara
  cimaung: { lat: -7.0961, lon: 107.555 }, // Bandung regency, West Java
  flores: { lat: -8.6574, lon: 121.0794 }, // the island only, like "bali"
  solok: { lat: -0.7997, lon: 100.6563 },
  "palangka-raya": { lat: -2.2161, lon: 113.9135 },
  "gunung-mas": { lat: -1.1101, lon: 113.8758 }, // Kuala Kurun, the regency seat
  sampit: { lat: -2.5333, lon: 112.95 },
  balikpapan: { lat: -1.2654, lon: 116.8312 },
  maumere: { lat: -8.6199, lon: 122.2111 },
  bengaluru: { lat: 12.9716, lon: 77.5946 },
} as const satisfies Record<string, { lat: number; lon: number }>;
export type PlaceKey = keyof typeof PLACES;

export const placePoint = (key: PlaceKey): Point => toWorld(PLACES[key].lat, PLACES[key].lon);

/** Where each country's name is written on the map: below or away from the pins, which rise above their place. */
export const COUNTRY_LABELS = {
  indonesia: toWorld(-10.2, 113), // the Indian Ocean below Java: pins rise above their place, never below
  india: toWorld(22.5, 78.5),
} as const;
export type CountryKey = keyof typeof COUNTRY_LABELS;

/** Photo file name (see photoKey in shared.ts) → where it was taken. */
export const PHOTO_PLACES: Record<string, PlaceKey> = {
  "1767448192604": "palangka-raya",
  "IMG_20231004_103159": "yogyakarta",
  "DSC03273": "cimaung",
  "DSC03284": "cimaung",
  "1767448015071": "denpasar",
  "1767470111411": "solok",
  "1776178418132": "bengaluru",
  "1776178632321": "bengaluru",
  "20260323_050719554_iOS": "bengaluru",
  "20260325_044654049_iOS": "bengaluru",
  "20260325_044700303_iOS": "bengaluru",
  "20260325_054100388_iOS": "bengaluru",
  "20260324_051618365_iOS": "bengaluru",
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
  "IMG_20250813_085717": "sekincau",
  "IMG-20250812-WA0007": "sekincau",
  "1767469955052": "bali",
  "IMG_0835": "denpasar",
  "DSC02001": "jakarta",
  "IMG-20250429-WA0007": "samboja-lestari",
  "IMG-20250429-WA0008": "samboja-lestari",
  "IMG-20250429-WA0005": "samboja-lestari",
  "DSC03948": "cimaung",
  "DSC03958": "cimaung",
  "DSC04045": "cimaung",
  "DSC04067": "cimaung",
  "IMG-20250206-WA0010": "denpasar",
  "PXL_20240517_043744399": "flores",
};
