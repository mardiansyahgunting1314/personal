import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { openGalleryPhoto } from "./gallery-helpers";

const total = Object.values(JSON.parse(readFileSync("content/photos.json", "utf8")) as Record<string, unknown[]>).flat().length;

test("field-notes gallery holds every job photo and opens a lightbox", async ({ page }) => {
  await page.goto("/personal/");
  const items = page.locator("#gallery [data-dive]");
  await expect(items).toHaveCount(total);
  await openGalleryPhoto(page);
  const box = page.getByRole("dialog");
  await expect(box).toBeVisible();
  const first = await box.locator("figcaption").innerText();
  await page.keyboard.press("ArrowRight");
  await expect(box.locator("figcaption")).not.toHaveText(first);
  await page.keyboard.press("Escape");
  await expect(box).toBeHidden();
});

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("a short mosaic; the button brings every photo, and one opens the lightbox", async ({ page }) => {
    await page.goto("/personal/id/");
    const photos = page.locator("#gallery [data-photo]");
    await expect(photos).toHaveCount(total);
    await expect(photos.locator("visible=true")).toHaveCount(6);
    await page.getByRole("button", { name: `Lihat semua ${total} foto` }).click();
    await expect(photos.locator("visible=true")).toHaveCount(total);
    await photos.nth(8).click();
    await expect(page.getByRole("dialog").locator("figcaption")).toContainText(`/ ${total}`);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("wide screens keep the still mosaic", async ({ page }) => {
    await page.goto("/personal/id/");
    await expect(page.locator("#gallery [data-dive]")).toHaveCount(0);
    await expect(page.locator("#gallery [data-photo]").first()).toBeVisible();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("every photo is in the page", async ({ page }) => {
    await page.goto("/personal/");
    await expect(page.locator("#gallery [data-photo]").last()).toBeVisible();
  });
});
