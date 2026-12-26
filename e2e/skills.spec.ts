import { expect, test } from "@playwright/test";

test("eight skill cards show their first skills; a tap opens the rest", async ({ page }) => {
  await page.goto("/personal/");
  const cards = page.locator("#skills [data-skill]");
  await expect(cards).toHaveCount(8);
  await expect(page.locator("#skills details")).toHaveCount(7); // languages fit without a tap
  const first = cards.first();
  await expect(first).toContainText("Product Ownership");
  await expect(first.locator("> p")).toBeHidden();
  await first.locator("summary").click();
  await expect(first).toHaveAttribute("open", "");
  await expect(first.locator("> p")).toBeVisible();
  await expect(first.locator("> p")).toContainText("Carbon MRV");
  await first.locator("summary").click();
  await expect(first).not.toHaveAttribute("open", "");
});
