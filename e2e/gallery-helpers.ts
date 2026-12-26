import type { Page } from "@playwright/test";

/**
 * Scrolls a little way into the field-notes gallery and clicks a photo that is fully on screen.
 * The gallery is N × 5vh tall, so "scroll it into view" would land at a depth that depends on the
 * number of photos, and the first visible item may be one passing the lens, off screen.
 */
export async function openGalleryPhoto(page: Page) {
  await page.locator("#gallery [data-dive]").first().waitFor({ state: "attached" });
  await page.evaluate(() => scrollTo(0, document.querySelector("#gallery .sticky")!.parentElement!.getBoundingClientRect().top + scrollY + innerHeight * 0.3));
  await page.waitForTimeout(800);
  const index = await page.locator("#gallery [data-dive]").evaluateAll((els) =>
    els.findIndex((el) => {
      const r = el.getBoundingClientRect();
      return getComputedStyle(el).visibility === "visible" && Number(getComputedStyle(el).opacity) > 0.5 && r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight;
    }),
  );
  if (index < 0) throw new Error("no gallery photo fully on screen");
  await page.locator("#gallery [data-dive]").nth(index).click({ force: true });
}
