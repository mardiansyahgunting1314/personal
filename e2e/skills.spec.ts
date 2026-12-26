import { expect, test } from "@playwright/test";

test("skills accordion has eight rows that expand and collapse", async ({ page }) => {
  await page.goto("/personal/");
  const rows = page.locator("#skills details");
  await expect(rows).toHaveCount(8);
  const first = rows.first();
  await first.locator("summary").click();
  await expect(first).toHaveAttribute("open", "");
  await expect(first.locator("p")).toBeVisible();
  await expect(first).toContainText("Carbon MRV");
  await first.locator("summary").click();
  await expect(first).not.toHaveAttribute("open", "");
});
