import { expect, test } from "@playwright/test";

test("case study sits after experience, with three steps that open project sheets", async ({ page }) => {
  await page.goto("/personal/");
  const ids = await page.locator("main > section[id]").evaluateAll((els) => els.map((el) => el.id));
  expect(ids.indexOf("case-study")).toBe(ids.indexOf("experience") + 1);
  const section = page.locator("#case-study");
  await expect(section.locator("ol > li")).toHaveCount(3);
  await expect(section.locator("mark.hl")).toHaveCount(1);
  await section.getByRole("button", { name: "Clino-Converter" }).click();
  await expect(page).toHaveURL(/#\/work\/clino-converter$/);
  await expect(page.getByRole("dialog").getByRole("heading", { name: "Clino-Converter" })).toBeVisible();
});

test("case study is translated", async ({ page }) => {
  await page.goto("/personal/id/");
  await expect(page.locator("#case-study h2")).toHaveText("Studi Kasus");
  await expect(page.locator("#case-study").getByRole("button", { name: "Otomatisasi Alur Kerja" })).toBeVisible();
});
