import { expect, test } from "@playwright/test";

test("the section bar stays on screen and marks the section being read", async ({ page }) => {
  await page.goto("/personal/id/");
  const nav = page.getByRole("navigation", { name: "Bagian" });
  await nav.getByRole("link", { name: "Keahlian" }).click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(nav.locator("[aria-current]")).toHaveText("Keahlian");
  // the heading is not hidden under the bar
  const [bar, heading] = await Promise.all([page.locator(".site-nav").boundingBox(), page.locator("#skills h2").boundingBox()]);
  expect(bar!.y).toBe(0);
  expect(heading!.y).toBeGreaterThanOrEqual(bar!.height);
});

test("phone: the menu lists the sections, closes on Escape and after a choice", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/personal/");
  const nav = page.getByRole("navigation", { name: "Sections" });
  await expect(nav).toBeHidden();
  await page.locator(".site-nav summary").click();
  await expect(nav.getByRole("link")).toHaveCount(8);
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await page.locator(".site-nav summary").click();
  await expect(nav).toBeVisible();
  await page.waitForFunction(() => history.state?.menu);
  await page.goBack(); // the phone's Back button closes the menu and stays on the page
  await expect(nav).toBeHidden();
  await expect(page).toHaveURL(/\/personal\/$/);
  await page.locator(".site-nav summary").click();
  await nav.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(nav).toBeHidden();
  await expect(page.locator(".site-nav")).toContainText("Projects");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test("the menu still opens", async ({ page }) => {
    await page.goto("/personal/");
    await page.locator(".site-nav summary").click();
    await expect(page.getByRole("link", { name: "Case study", exact: true })).toBeVisible();
  });
});
