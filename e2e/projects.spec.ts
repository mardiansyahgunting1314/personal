import { expect, test } from "@playwright/test";

const cards = "#projects [data-rail-card]";

test("three rails: work for TREEO first, then Android apps, then other projects and a link to all of them", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.locator(cards)).toHaveCount(19);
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
  await expect(cta).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314/audio_transkript");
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
  await expect(popup).toHaveURL(/github\.com\/mardiansyahgunting1314\?tab=repositories/);
});

test("Clino-Converter deep link shows the clinometer method and links its repository", async ({ page }) => {
  await page.goto("/personal/#/work/clino-converter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Clino-Converter" })).toBeVisible();
  await expect(dialog.getByRole("img", { name: /clinometer/ })).toBeVisible();
  await expect(dialog.getByRole("link", { name: /^GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314/clino-converter");
});

test("Exam Practice is the last project and links its live website", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.locator(cards).nth(-2)).toContainText("Exam Practice");
  await page.goto("/personal/#/work/practice-test");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Exam Practice" })).toBeVisible();
  await expect(dialog).toContainText("100 questions");
  await expect(dialog.getByRole("link", { name: /website/i })).toHaveAttribute("href", "https://mardiansyahgunting1314.github.io/practice-test/");
});

test("an Android app card offers its APK and repository, only while it is the current card", async ({ page }) => {
  await page.goto("/personal/");
  const card = page.locator(cards).filter({ hasText: "Bakul" });
  await card.scrollIntoViewIfNeeded();
  await expect(card).toContainText("Android phone & tablet");
  await expect(card).toContainText("Android 6.0 or newer");
  await expect(card.getByRole("link", { name: /Download APK/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314/Bakul/releases/download/v1.3.0/Bakul-v1.3.0.apk");
  await expect(card.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314/Bakul");
  const next = page.locator(cards).filter({ hasText: "Minimal Launcher" });
  await expect(next.locator("a").first()).toBeHidden();
  await card.getByRole("button").focus();
  await page.keyboard.press("ArrowRight");
  await expect(next.getByRole("button")).toBeFocused();
  await expect(next.getByRole("link", { name: /Download APK/ })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog").getByRole("heading", { name: "Minimal Launcher" })).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText("Why I built it");
});

test("Oboy says in every language that it is a simulation", async ({ page }) => {
  for (const [path, text] of [["", /No driver will come and no money is charged/], ["id/", /hanya simulasi/], ["zh/", /全部是模拟的/]] as const) {
    await page.goto(`/personal/${path}#/work/oboy`);
    await expect(page.getByRole("dialog")).toContainText(text);
  }
});
