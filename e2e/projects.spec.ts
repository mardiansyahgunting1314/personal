import { expect, test } from "@playwright/test";

const cards = "#projects [data-project-card]";

test("two groups: work for TREEO first, then every personal project and a link to all of them", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.locator(cards)).toHaveCount(19);
  await expect(page.locator(cards).first()).toContainText("AKAR dMRV");
  await expect(page.locator(cards).nth(1)).toContainText("AKAR for EUDR");
  await expect(page.locator(cards).nth(2)).toContainText("TREEO Indonesia Website");
  await expect(page.locator("#projects a").last()).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314?tab=repositories");
  // personal projects: NANDUR first, then DBH Meter, Polybag Counter and Clino-Converter; the tools come after the last app
  await expect(page.locator("#projects h3")).toHaveText(["Professional work", "Personal projects"]);
  for (const [i, name] of ["NANDUR", "DBH Meter", "Polybag Counter", "Clino-Converter"].entries()) await expect(page.locator(cards).nth(5 + i)).toContainText(name);
  const apps = page.locator(cards).filter({ hasText: "Download APK" });
  await expect(apps).toHaveCount(10); // nine Android apps and NANDUR; DBH Meter is private
  await expect(apps.first()).toContainText("NANDUR");
  await expect(apps.last()).toContainText("Kalkula");
});

test("opening a card shows its sheet and deep link; Escape closes it", async ({ page }) => {
  await page.goto("/personal/");
  await page.locator(cards).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "AKAR dMRV" })).toBeVisible();
  await expect(page).toHaveURL(/#\/work\/akar-dmrv$/);
  await expect(dialog).toContainText("land plotting by GPS walk");
  await expect(dialog).toContainText("confidential");
  await expect(dialog.getByRole("link", { name: /^Try AKAR/ })).toHaveAttribute("href", "https://treeo.id/get-started/");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).not.toHaveURL(/#\/work/);
});

test("every work card has a button to its public page: the website or the GitHub repository", async ({ page }) => {
  await page.goto("/personal/id/");
  const link = (title: string) => page.locator(cards).filter({ has: page.getByRole("button", { name: new RegExp(`^${title}`) }) }).locator("a[target=_blank]");
  for (const [title, label, href] of [["AKAR dMRV", "Coba AKAR", "https://treeo.id/get-started/"], ["AKAR untuk EUDR", "Coba AKAR", "https://treeo.id/get-started/"], ["Website TREEO Indonesia", "Kunjungi website", "https://treeo.id/"], ["Otomatisasi Alur Kerja", "Lihat di GitHub", "https://github.com/mardiansyahgunting1314/workflow-automation"], ["Alat Otomatisasi Kantor", "Lihat di GitHub", "https://github.com/mardiansyahgunting1314/office-automation-toolkit"]]) {
    await expect(link(title)).toHaveAttribute("href", href);
    await expect(link(title)).toHaveAttribute("rel", /noopener/);
    await expect(link(title)).toHaveAccessibleName(`${label}: ${title} (terbuka di tab baru)`);
  }
});

test("keyboard: Enter opens, Escape closes and returns focus to the card", async ({ page }) => {
  await page.goto("/personal/");
  const first = page.locator(cards).first().getByRole("button");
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

test("Clino-Converter deep link shows the clinometer method and links its repository", async ({ page }) => {
  await page.goto("/personal/#/work/clino-converter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Clino-Converter" })).toBeVisible();
  await expect(dialog.getByRole("img", { name: /clinometer/ })).toBeVisible();
  await expect(dialog.getByRole("link", { name: /^GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314/clino-converter");
});

test("Exam Practice is the last project and links its live website", async ({ page }) => {
  // straight to the deep link: a hash set while the page is still hydrating is overwritten by Next's router
  await page.goto("/personal/#/work/practice-test");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Exam Practice" })).toBeVisible();
  await expect(dialog).toContainText("100 questions");
  await expect(dialog.getByRole("link", { name: /website/i })).toHaveAttribute("href", "https://mardiansyahgunting1314.github.io/practice-test/");
  await page.goto("/personal/");
  await expect(page.locator(cards).last()).toContainText("Exam Practice");
});

test("an Android app card offers its APK and repository, and opens its story", async ({ page }) => {
  await page.goto("/personal/");
  const card = page.locator(cards).filter({ hasText: "Bakul" });
  await card.scrollIntoViewIfNeeded();
  await expect(card).toContainText("Android phone & tablet");
  await expect(card).toContainText("Android 6.0 or newer");
  await expect(card.getByRole("link", { name: /Download APK/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314/Bakul/releases/download/v1.3.0/Bakul-v1.3.0.apk");
  await expect(card.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314/Bakul");
  await card.click({ position: { x: 40, y: 40 } }); // the picture opens it too
  await expect(page.getByRole("dialog").getByRole("heading", { name: "Bakul" })).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText("Why I built it");
});

test("DBH Meter is private: its card and sheet offer to contact me, with no download or repository", async ({ page }) => {
  await page.goto("/personal/id/");
  const card = page.locator(cards).filter({ hasText: "DBH Meter" });
  await expect(card).toContainText("Aplikasi privat");
  const ask = /^mailto:[^?]+\?subject=Berminat%20dengan%20DBH%20Meter$/;
  await expect(card.getByRole("link", { name: "Hubungi saya: DBH Meter" })).toHaveAttribute("href", ask);
  await card.click({ position: { x: 40, y: 40 } });
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("tidak ada unduhan publik");
  await expect(dialog.getByRole("link", { name: "Hubungi saya: DBH Meter" })).toHaveAttribute("href", ask);
  await expect(dialog.getByRole("link", { name: /^LinkedIn: DBH Meter/ })).toBeVisible();
  await expect(page.locator('a[href*="dbh-detector"]')).toHaveCount(0);
});

test("the hero shows NANDUR on the tablet behind AKAR on the phone, and its name opens the sheet", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.locator('#about img[src*="/nandur/detail.webp"]')).toBeVisible();
  await expect(page.locator('#about img[src*="/akar-dmrv/home.webp"]')).toBeVisible();
  await page.locator("#about").getByRole("button", { name: "NANDUR" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "NANDUR" })).toBeVisible();
  await expect(dialog).toContainText("no real money moves");
  await expect(dialog.getByRole("link", { name: /^Download APK: NANDUR/ })).toHaveAttribute("href", /nandur-web\/releases\/download\/aplikasi-v[\d.]+\/nandur-v[\d.]+\.apk$/);
  await expect(dialog.getByRole("link", { name: /^GitHub: NANDUR/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314/nandur-web");
  await expect(dialog.getByRole("link", { name: /^Visit website/ })).toHaveAttribute("href", "https://mardiansyahgunting1314.github.io/nandur-web/");
});

test("Oboy says in every language that it is a simulation", async ({ page }) => {
  for (const [path, text] of [["", /No driver will come and no money is charged/], ["id/", /hanya simulasi/], ["zh/", /全部是模拟的/]] as const) {
    await page.goto(`/personal/${path}#/work/oboy`);
    await expect(page.getByRole("dialog")).toContainText(text);
  }
});

test("the tool and web project cards link straight to their repositories", async ({ page }) => {
  await page.goto("/personal/");
  for (const repo of ["workflow-automation", "office-automation-toolkit", "audio_transkript", "CAD-converter", "practice-test"]) {
    const link = page.locator(`[data-project-card] a[href="https://github.com/mardiansyahgunting1314/${repo}"]`);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("target", "_blank");
  }
});
