// One-off: draws the site's icons from one mark, the white letters MG on the accent green.
// Rerun with `npm run icons` after changing it, then bump ICON_VERSION in lib/metadata.ts.
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const GREEN = "#1c7a48"; // --accent in app/globals.css
/** `scale` shrinks the letters, `rx` rounds the tile (0 where the system cuts its own shape). */
const mark = ({ rx, scale = 1 }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${rx}" fill="${GREEN}"/><path d="M9 44V21l10.5 13L30 21v23M55 25.2A10.8 10.8 0 1 0 56 36H48" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"${scale === 1 ? "" : ` transform="translate(32 32) scale(${scale}) translate(-32 -32.5)"`}/></svg>\n`;
const png = (svg, size) => sharp(Buffer.from(svg), { density: (72 * size) / 64 }).resize(size, size).png().toBuffer();

const tile = mark({ rx: 15 });
await writeFile("public/favicon.svg", tile);

// favicon.ico: a 6-byte header, one 16-byte entry per size, then the PNGs themselves
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(tile, s)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(s, e);
  head.writeUInt8(s, e + 1);
  head.writeUInt16LE(1, e + 4);
  head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(images[i].length, e + 8);
  head.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
await writeFile("public/favicon.ico", Buffer.concat([head, ...images]));

await writeFile("public/apple-touch-icon.png", await png(mark({ rx: 0 }), 180));
for (const s of [192, 512]) await writeFile(`public/icon-${s}.png`, await png(tile, s));
await writeFile("public/icon-maskable-512.png", await png(mark({ rx: 0, scale: 0.86 }), 512)); // inside the 80% safe zone
console.log("wrote the site icons");
