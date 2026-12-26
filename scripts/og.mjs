// One-off: draws the 1200×630 link-preview card to public/og.png (lib/metadata.ts points at it).
// Same type, ink and green as the site; rerun with `npm run og` when the name, title or hero line changes.
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const NAME = "Mardiansyah Gunting";
const ROLE = "Technology & Customer Success Manager · Product & Carbon MRV";
const LINE = ["I make tree and carbon data ", "trustworthy", ", from the field to the report — and build the tools that get it there."];
const FACTS = "TREEO Indonesia · teams across 6 countries and regions";
const URL_TEXT = "mardiansyahgunting1314.github.io/personal";

const font = async (family, file, weight) =>
  `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${(await readFile(`node_modules/${file}`)).toString("base64")}) format("woff2")}`;

const html = `<!doctype html><meta charset="utf-8"><style>
${await font("Jakarta", "@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2", "200 800")}${await font("Kalam", "@fontsource/kalam/files/kalam-latin-400-normal.woff2", 400)}
*{margin:0;box-sizing:border-box}
body{word-spacing:.06em;width:1200px;height:630px;background:#fff;color:#181818;font-family:Jakarta,sans-serif;padding:72px 84px;display:flex;flex-direction:column}
.head{display:flex;align-items:center;gap:24px}
.head svg{width:84px;height:84px}
.name{font-size:34px;font-weight:700;line-height:1.3}
.muted{color:#5c625e;font-size:25px;line-height:1.4}
.line{margin-top:auto;font-size:54px;font-weight:700;letter-spacing:-.02em;line-height:1.2;max-width:1000px}
mark{background:none;color:#1c7a48;font-family:Kalam;font-weight:400;letter-spacing:0}
.foot.muted{font-size:20px}
.foot{margin-top:auto;padding-top:26px;border-top:2px solid #f0f0f0;display:flex;justify-content:space-between;gap:32px;white-space:nowrap}
</style>
<div class="head">${await readFile("public/favicon.svg", "utf8")}<div><p class="name">${NAME}</p>
<p class="muted">${ROLE.replace("&", "&amp;")}</p></div></div>
<p class="line">${LINE[0]}<mark>${LINE[1]}</mark>${LINE[2]}</p>
<p class="foot muted"><span>${FACTS}</span><span>${URL_TEXT}</span></p>`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.png" });
await browser.close();
console.log("wrote public/og.png");
