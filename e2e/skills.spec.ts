import { expect, test } from "@playwright/test";

test("skills accordion has eight rows that expand and collapse", async ({ page }) => {
  await page.goto("/personal/");
  const rows = page.locator("#skills button[aria-expanded]");
  await expect(rows).toHaveCount(8);
  await rows.first().click();
  await expect(rows.first()).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#skills [role=region]").first()).toContainText("Carbon MRV");
  await rows.first().click();
  await expect(rows.first()).toHaveAttribute("aria-expanded", "false");
});
