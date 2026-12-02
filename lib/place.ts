import type { Lang, Place } from "@/content/types";

/** "Kintamani, Bali" — or "京打马尼，巴厘岛" with the Chinese comma. */
export const placeLabel = (p: Pick<Place, "name" | "region">, lang: Lang) => `${p.name}${lang === "zh" ? "，" : ", "}${p.region}`;

/** "{n} photos" → "3 photos", choosing the singular template for one. */
export const photoCount = (t: { photo: string; photos: string }, n: number) => (n === 1 ? t.photo : t.photos).replace("{n}", String(n));
