import { expect, test } from "@playwright/test";

test("identity, status and language switch are in the first viewport", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mardiansyah Gunting");
  await expect(page.locator(".site-nav").getByRole("navigation", { name: "Language" })).toBeInViewport();

  // a plain mailto link: on phones the mail app opens, instead of a silent copy
  await expect(page.getByRole("link", { name: /^Get in touch/ })).toHaveAttribute("href", "mailto:mardiansyahgunting1314@gmail.com");
  await expect(page.locator("#about").getByRole("link", { name: "See the case study" })).toHaveAttribute("href", "#case-study");
  await expect(page.locator("#now")).toContainText("Technology & Customer Success Manager");
});

test("the separate organisations section is gone", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.locator("#organizations")).toHaveCount(0);
  await expect(page.locator("#about a[href='https://treeo.id/']")).toHaveAttribute("target", "_blank");
});

test("products line points to GitHub, without project names or AI", async ({ page }) => {
  await page.goto("/personal/");
  const line = page.getByText("I build products at work", { exact: false });
  await expect(line).not.toContainText("AI");
  await expect(line).not.toContainText("CAD Converter");
  await expect(line.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314?tab=repositories");
  await expect(page.locator("#now")).toContainText("data-driven");
  await expect(page.locator("#now")).not.toContainText("TREEO cloud");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("name, hero sentence and products line are readable", async ({ page }) => {
    await page.goto("/personal/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("from the field to the report", { exact: false })).toBeVisible();
    await expect(page.getByText("I build products at work", { exact: false })).toBeVisible();
  });
});

test("unknown pages go straight to the home page", async ({ page }) => {
  await page.goto("/personal/does-not-exist/");
  await expect(page).toHaveURL(/\/personal\/$/);
});
