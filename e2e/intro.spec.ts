import { expect, test } from "@playwright/test";

test("identity, status and language switch are in the first viewport", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/personal/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mardiansyah Gunting");
  await expect(page.locator("#about").getByRole("navigation", { name: "Language" })).toBeInViewport();

  const badge = page.getByRole("button", { name: /^Get in touch/ });
  await expect(badge).toContainText("Click to copy my email");
  await badge.click();
  await expect(badge).toContainText("Copied to clipboard");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("mardiansyahgunting168@gmail.com");
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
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
  await expect(line.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/mardiansyahgunting168?tab=repositories");
  await expect(page.locator("#now")).toContainText("data-driven");
  await expect(page.locator("#now")).not.toContainText("TREEO cloud");
});

test("numbers sit under the Now statement: four counts, their source, no working hours", async ({ page }) => {
  await page.goto("/personal/");
  const numbers = page.locator("#numbers");
  await expect(numbers.locator("dl > div")).toHaveCount(4);
  await expect(numbers.locator("dd")).toHaveText(["27", /^\d+$/, "80", "4"]);
  await expect(numbers).toContainText("Commits update automatically from GitLab and GitHub");
  await expect(numbers).not.toContainText(/hours?/i);
  await page.goto("/personal/id/");
  await expect(page.locator("#numbers h2")).toHaveText("Dalam angka");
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
