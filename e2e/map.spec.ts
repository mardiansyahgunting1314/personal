import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const total = Object.values(JSON.parse(readFileSync("content/photos.json", "utf8")) as Record<string, unknown[]>).flat().length;

test("the map sits between the case study and the field notes", async ({ page }) => {
  await page.goto("/personal/");
  const ids = await page.locator("main > section[id]").evaluateAll((els) => els.map((el) => el.id));
  expect(ids.indexOf("map")).toBe(ids.indexOf("case-study") + 1);
  expect(ids.indexOf("gallery")).toBe(ids.indexOf("map") + 1);
});

test("pins add up to every photo, on a wide and a narrow screen", async ({ page }) => {
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/personal/");
    await page.locator("#map").scrollIntoViewIfNeeded();
    const counts = await page.locator("#map .map-pin > span:first-child").allInnerTexts(); // the number, not the tooltip
    expect(counts.map(Number).reduce((a, b) => a + b, 0), `${width}px`).toBe(total);
  }
});

test("a place opens the lightbox with just its photos; focus comes back", async ({ page }) => {
  await page.goto("/personal/");
  const chip = page.locator("#map .map-chip", { hasText: "Gunung Mas" });
  await chip.click();
  const box = page.getByRole("dialog");
  await expect(box.locator("figcaption")).toContainText("Gunung Mas, Central Kalimantan");
  await expect(box.locator("figcaption")).toContainText("1 / 5");
  await page.keyboard.press("Escape");
  await expect(box).toBeHidden();
  await expect(chip).toBeFocused();
});

test("an inset pin opens its photo, in Indonesian", async ({ page }) => {
  await page.goto("/personal/id/");
  await page.locator("#map .map-pin[aria-label^='Kampala, Uganda']").click();
  const box = page.getByRole("dialog");
  await expect(box.locator("figcaption")).toContainText("1 / 1");
  await expect(page.locator("#map h2")).toHaveText("Lokasi");
});
