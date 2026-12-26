// One-off: writes web-sized WebP copies of public/images/jobs/** to public/images/jobs-web/**,
// square thumbnails for the photo-map pins to public/images/jobs-thumb/**,
// copies of at most 720 px for phones to public/images/jobs-small/**,
// and a dimension manifest to content/photos.json. Originals are left untouched.
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const SRC = "public/images/jobs";
const OUT = "public/images/jobs-web";
const THUMB = "public/images/jobs-thumb";
const SMALL = "public/images/jobs-small";
/** Map pins show photos at 56 px; twice that for sharp screens. */
const THUMB_PX = 120;
/** Web copies stay under this size (tests/unit/photos.test.ts checks it). */
const MAX_BYTES = 400 * 1024;
const QUALITIES = [70, 62, 55];
const IMG = new Set([".jpg", ".jpeg", ".png", ".webp"]);

const manifest = {};
for (const slug of (await readdir(SRC)).sort((a, b) => a.localeCompare(b))) {
  if (!(await stat(join(SRC, slug))).isDirectory()) continue;
  const files = (await readdir(join(SRC, slug)))
    .filter((f) => IMG.has(extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));
  await mkdir(join(OUT, slug), { recursive: true });
  await mkdir(join(THUMB, slug), { recursive: true });
  await mkdir(join(SMALL, slug), { recursive: true });
  manifest[slug] = [];
  for (const f of files) {
    const name = `${basename(f, extname(f))}.webp`;
    // busy scenes (foliage, woven mats) can run large at q70: step the quality down until the copy fits
    let info;
    for (const quality of QUALITIES) {
      info = await sharp(join(SRC, slug, f))
        .rotate()
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toFile(join(OUT, slug, name));
      if (info.size < MAX_BYTES) break;
    }
    if (info.size >= MAX_BYTES) throw new Error(`${slug}/${f}: still ${info.size} bytes at the lowest quality`);
    await sharp(join(OUT, slug, name)).resize({ width: 720, height: 720, fit: "inside", withoutEnlargement: true }).webp({ quality: 68, effort: 6 }).toFile(join(SMALL, slug, name));
    await sharp(join(SRC, slug, f))
      .rotate()
      .resize({ width: THUMB_PX, height: THUMB_PX, fit: "cover", position: "attention" })
      .webp({ quality: 72 })
      .toFile(join(THUMB, slug, name));
    manifest[slug].push({ src: `/images/jobs-web/${slug}/${name}`, w: info.width, h: info.height });
  }
}
// footer portrait: 2× a 160×200 box
await sharp("public/profile.jpg").resize({ width: 320, height: 400, fit: "cover", position: "attention" }).webp({ quality: 80 }).toFile("public/images/profile.webp");

await writeFile("content/photos.json", `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`wrote ${Object.values(manifest).flat().length} photos`);
