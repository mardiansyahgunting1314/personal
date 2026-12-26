import { expect, test } from "@playwright/test";

test("back-to-top button appears only while scrolling up, and scrolls home", async ({ page }) => {
  await page.goto("/personal/id/");
  const btn = page.getByRole("button", { name: "Kembali ke atas" });
  await expect(btn).not.toHaveClass(/is-on/);
  await expect(btn).toHaveAttribute("inert", "");
  await page.evaluate(() => scrollTo(0, innerHeight * 3));
  await page.waitForTimeout(300);
  await expect(btn).not.toHaveClass(/is-on/);
  await page.evaluate(() => scrollTo(0, innerHeight * 2));
  await expect(btn).toHaveClass(/is-on/);
  await expect(btn).not.toHaveAttribute("inert", "");
  await btn.click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(btn).not.toHaveClass(/is-on/);
});
