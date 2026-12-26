import { expect, test } from "@playwright/test";

test("case study comes first after the intro, with four steps that open project sheets", async ({ page }) => {
  await page.goto("/personal/");
  const ids = await page.locator("main section[id]").evaluateAll((els) => els.map((el) => el.id));
  expect(ids.slice(0, 4)).toEqual(["about", "case-study", "contact", "projects"]);
  const section = page.locator("#case-study");
  await expect(section.locator("ol > li")).toHaveCount(4);
  await expect(section.locator("mark.hl")).toHaveCount(1);
  // each step shows one sentence; the rest is in the page but folded
  const link = section.getByRole("button", { name: "AKAR dMRV" });
  await expect(link).toBeHidden();
  await section.locator("li").first().locator("summary").click();
  await link.click();
  await expect(page).toHaveURL(/#\/work\/akar-dmrv$/);
  await expect(page.getByRole("dialog").getByRole("heading", { name: "AKAR dMRV" })).toBeVisible();
});

test("case study is translated", async ({ page }) => {
  await page.goto("/personal/id/");
  await expect(page.locator("#case-study h2")).toHaveText("Studi Kasus");
  await expect(page.locator("#case-study").locator("ol")).toContainText("Otomatisasi Alur Kerja");
});
