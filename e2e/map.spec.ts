import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const total = Object.values(JSON.parse(readFileSync("content/photos.json", "utf8")) as Record<string, unknown[]>).flat().length;
const pinCounts = (page: Page) =>
  page.locator("#map .map-marker").evaluateAll((els) => els.map((el) => Number(/— (\d+)/.exec(el.getAttribute("aria-label") ?? "")?.[1] ?? 0)));

test.beforeEach(async ({ page }) => {
  await page.goto("/personal/");
  await page.locator("#map .map-stage").scrollIntoViewIfNeeded();
  await expect(page.locator("#map .map-stage")).toHaveClass(/is-ready/);
});

test("the page follows the order of the menu: skills, then the blog, the map and the field notes", async ({ page }) => {
  const ids = await page.locator("main section[id]").evaluateAll((els) => els.map((el) => el.id));
  expect(ids.slice(ids.indexOf("projects"))).toEqual(["projects", "experience", "skills", "blog", "map", "gallery"]);
  // the menu names each section once, in this order (the bar repeats some of them)
  const hrefs = await page.locator("header a[href^='#'], nav a[href^='#']").evaluateAll((els) => els.map((el) => el.getAttribute("href")!.slice(1)));
  const menu = [...new Set(hrefs)].filter((id) => ids.includes(id) && !["about", "contact"].includes(id));
  expect(menu).toEqual(ids.filter((id) => !["about", "contact"].includes(id)));
});

test("on a wide screen the opening view pins every photo; every place is in the list", async ({ page }) => {
  expect((await pinCounts(page)).reduce((a, b) => a + b, 0)).toBe(total);
  await expect(page.locator("#map .map-chip")).toHaveCount(26);
});

test("pins are photo thumbnails that load", async ({ page }) => {
  for (const img of await page.locator("#map .map-marker img").all()) {
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test("a pin flies there and opens its photo; Escape closes the card and focus returns", async ({ page }) => {
  const pin = page.locator("#map .map-marker[aria-label^='Solok, West Sumatra']");
  await pin.click();
  const card = page.locator("#map .map-card");
  await expect(card).toContainText("Solok, West Sumatra");
  await page.keyboard.press("Escape");
  await expect(card).toHaveCount(0);
  await expect(pin).toBeFocused();
});

test("a merged pin zooms in until its places stand apart", async ({ page }) => {
  await expect(page.locator("#map .map-marker[aria-label^='Palangka Raya, Central Kalimantan']")).toHaveCount(0);
  await page.locator("#map .map-marker[aria-label^='Gunung Mas']").click();
  await expect(page.locator("#map .map-marker[aria-label^='Palangka Raya, Central Kalimantan']")).toHaveCount(1);
  // Malahoi is a village beside Gunung Mas: too close to stand apart even fully zoomed in, so they keep one pin
  await expect(page.locator("#map .map-marker[aria-label^='Gunung Mas · Malahoi']")).toHaveCount(1);
  await expect(page.locator("#map .map-card")).toHaveCount(0);
});

test("a place in the list opens its photos; the card steps through them and opens the lightbox", async ({ page }) => {
  await page.locator("#map .map-chip", { hasText: "Gunung Mas" }).click();
  const card = page.locator("#map .map-card");
  await expect(card).toContainText("1 / 7");
  await card.getByRole("button", { name: "Next" }).click();
  await expect(card).toContainText("2 / 7");
  await card.locator(".map-card-photo").click();
  const box = page.getByRole("dialog", { name: "HPPS Project Coordinator Assistant" });
  await expect(box.locator("figcaption")).toContainText("2 / 7");
  await page.keyboard.press("Escape");
  await expect(box).toBeHidden();
  await expect(card).toBeVisible();
});

test("dragging moves the map; the buttons zoom and bring every place back", async ({ page }) => {
  const svg = page.locator("#map .map-stage > svg");
  const start = await svg.getAttribute("viewBox");
  const box = (await page.locator("#map .map-stage").boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height - 60);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 200, box.y + box.height - 60, { steps: 8 });
  await page.mouse.up();
  await expect.poll(() => svg.getAttribute("viewBox")).not.toBe(start);
  await page.getByRole("button", { name: "Zoom in" }).click();
  await page.getByRole("button", { name: "Show all places" }).click();
  await expect.poll(() => svg.getAttribute("viewBox")).toBe(start);
});

// laptops: a map 475–530 px tall once had the card drop below its pin, cut off by the map's bottom edge
for (const viewport of [{ width: 1366, height: 768 }, { width: 1280, height: 720 }, { width: 1440, height: 900 }]) {
  test.describe(`${viewport.width} × ${viewport.height}`, () => {
    test.use({ viewport });
    test("the photo card opens whole, inside the map and clear of its pin", async ({ page }) => {
      for (const place of ["Medan, North Sumatra", "Solok, West Sumatra"]) {
        await page.locator(`#map .map-marker[aria-label^='${place}']`).click();
        const card = page.locator("#map .map-card");
        await expect(card).toContainText(place);
        await expect(card).not.toHaveClass(/is-docked/);
        await page.waitForTimeout(450); // the card's entrance
        const stage = (await page.locator("#map .map-stage").boundingBox())!;
        const box = (await card.boundingBox())!;
        expect(box.y).toBeGreaterThanOrEqual(stage.y);
        expect(box.y + box.height).toBeLessThanOrEqual(stage.y + stage.height);
        expect(box.x).toBeGreaterThanOrEqual(stage.x);
        expect(box.x + box.width).toBeLessThanOrEqual(stage.x + stage.width);
        const pin = (await page.locator("#map .map-marker.is-active").boundingBox())!;
        const overlap = Math.max(0, Math.min(box.x + box.width, pin.x + pin.width) - Math.max(box.x, pin.x)) * Math.max(0, Math.min(box.y + box.height, pin.y + pin.height) - Math.max(box.y, pin.y));
        expect(overlap).toBe(0);
        await page.keyboard.press("Escape");
        await page.getByRole("button", { name: "Show all places" }).click();
        await page.waitForTimeout(700);
      }
    });
  });
}

test.describe("small screen", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  test("opens on Indonesia, with the photo card docked below the pin and no sideways scroll", async ({ page }) => {
    expect((await pinCounts(page)).reduce((a, b) => a + b, 0)).toBe(total - 7); // all but Bengaluru's 7
    await page.locator("#map .map-chip", { hasText: "Kintamani" }).click();
    await expect(page.locator("#map .map-card.is-docked")).toContainText("Kintamani, Bali");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
});

test("translated in Indonesian", async ({ page }) => {
  await page.goto("/personal/id/");
  await expect(page.locator("#map h2")).toHaveText("Lokasi");
  await page.locator("#map .map-stage").scrollIntoViewIfNeeded(); // the map loads when it is near
  await expect(page.getByRole("button", { name: "Perbesar" })).toBeVisible();
  await page.locator("#map .map-chip", { hasText: "Palangka Raya" }).click();
  await expect(page.locator("#map .map-card")).toContainText("Palangka Raya, Kalimantan Tengah");
});
