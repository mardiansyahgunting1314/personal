// One-off: draws the 1200×630 link-preview card to public/og.png (lib/metadata.ts points at it).
// Same paper, ink and handwriting as the site; rerun with `npm run og` when the name, title or hero line changes.
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const NAME = "Mardiansyah Gunting";
const ROLE = "Technology & Customer Success Manager · Product & Carbon MRV";
const LINE = ["I make tree and carbon data ", "trustworthy", ", from the field to the report — and build the tools that get it there."];
// no commit count here: it changes daily (content/commits.json) and this card is drawn by hand
const FACTS = "27 projects · 80 sprint reviews · teams across 6 countries and regions";
const URL_TEXT = "mardiansyahgunting168.github.io/personal";

const font = async (weight) =>
  `@font-face{font-family:Kalam;font-weight:${weight};src:url(data:font/woff2;base64,${(
    await readFile(`node_modules/@fontsource/kalam/files/kalam-latin-${weight}-normal.woff2`)
  ).toString("base64")}) format("woff2")}`;

const html = `<!doctype html><meta charset="utf-8"><style>
${await font(400)}${await font(700)}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fff;color:#181818;font-family:Kalam,cursive;padding:72px 84px;display:flex;flex-direction:column}
.name{font-size:34px;line-height:1.3}
.muted{color:#666;font-size:25px;line-height:1.4}
.line{margin-top:auto;font-size:56px;line-height:1.22;max-width:1000px}
mark{background:linear-gradient(transparent 12%,#f4efb4 12%,#f4efb4 92%,transparent 92%);color:inherit;padding:0 1px}
.foot{margin-top:auto;padding-top:26px;border-top:2px solid #f0f0f0;display:flex;justify-content:space-between;gap:32px;white-space:nowrap}
</style>
<p class="name">${NAME}</p>
<p class="muted">${ROLE.replace("&", "&amp;")}</p>
<p class="line">${LINE[0]}<mark>${LINE[1]}</mark>${LINE[2]}</p>
<p class="foot muted"><span>${FACTS}</span><span>${URL_TEXT}</span></p>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.png" });
await browser.close();
console.log("wrote public/og.png");
