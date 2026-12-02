import { expect, test } from "@playwright/test";

test("skills accordion has seven rows that expand and collapse", async ({ page }) => {
  await page.goto("/personal/");
  const rows = page.locator("#skills button[aria-expanded]");
  await expect(rows).toHaveCount(7);
  await rows.first().click();
  await expect(rows.first()).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#skills [role=region]").first()).toContainText("Python");
  await rows.first().click();
  await expect(rows.first()).toHaveAttribute("aria-expanded", "false");
});
