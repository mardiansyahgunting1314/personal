import { expect, test } from "@playwright/test";

const cards = "#projects [data-rail-card]";

test("rail lists ten projects, work for TREEO first, plus a link to all of them", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.locator(cards)).toHaveCount(11);
  await expect(page.locator(cards).first()).toContainText("AKAR dMRV");
  await expect(page.locator(cards).nth(1)).toContainText("AKAR for EUDR");
  await expect(page.locator(cards).nth(2)).toContainText("TREEO Indonesia Website");
  await expect(page.locator(cards).last()).toHaveAttribute("aria-label", /GitHub/);
});

test("opening a card shows its sheet and deep link; Escape closes it", async ({ page }) => {
  await page.goto("/personal/");
  await page.locator(cards).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "AKAR dMRV" })).toBeVisible();
  await expect(page).toHaveURL(/#\/work\/akar-dmrv$/);
  await expect(dialog).toContainText("land plotting by GPS walk");
  await expect(dialog).toContainText("confidential");
  await expect(dialog.getByRole("link", { name: /website/i })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).not.toHaveURL(/#\/work/);
});

test("keyboard: Enter opens, Escape closes and returns focus to the card", async ({ page }) => {
  await page.goto("/personal/");
  const first = page.locator(cards).first();
  await first.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(first).toBeFocused();
});

test("deep link opens the sheet in Chinese with a GitHub call to action", async ({ page }) => {
  await page.goto("/personal/zh/#/work/audio-transkript");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Audio Transkript" })).toBeVisible();
  const cta = dialog.getByRole("link", { name: /在 GitHub 查看/ });
  await expect(cta).toHaveAttribute("href", "https://github.com/mardiansyahgunting168/audio_transkript");
  await expect(cta).toHaveAttribute("target", "_blank");
});

test("browser back closes a sheet opened by click", async ({ page }) => {
  await page.goto("/personal/");
  await page.locator(cards).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("saved language + deep link lands on that language with the sheet open", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lang", "id"));
  await page.goto("/personal/#/work/audio-transkript");
  await expect(page).toHaveURL(/\/personal\/id\/#\/work\/audio-transkript$/);
  await expect(page.getByRole("dialog").getByRole("link", { name: /Lihat di GitHub/ })).toBeVisible();
});

test("the last card opens all repositories on GitHub", async ({ page }) => {
  await page.goto("/personal/");
  const last = page.locator(cards).last();
  await last.click();
  await page.waitForTimeout(900);
  const [popup] = await Promise.all([page.waitForEvent("popup"), last.click()]);
  await expect(popup).toHaveURL(/github\.com\/mardiansyahgunting168\?tab=repositories/);
});

test("Clino-Converter deep link shows the clinometer method and links its repository", async ({ page }) => {
  await page.goto("/personal/#/work/clino-converter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Clino-Converter" })).toBeVisible();
  await expect(dialog.getByRole("img", { name: /clinometer/ }).first()).toBeVisible();
  await expect(dialog.getByRole("link", { name: /View on GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting168/clino-converter");
});

test("Exam Practice is the last project and links its live website", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.locator(cards).nth(-2)).toContainText("Exam Practice");
  await page.goto("/personal/#/work/practice-test");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Exam Practice" })).toBeVisible();
  await expect(dialog).toContainText("100 questions");
  await expect(dialog.getByRole("link", { name: /website/i })).toHaveAttribute("href", "https://mardiansyahgunting168.github.io/practice-test/");
});
