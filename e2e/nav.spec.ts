import { expect, test, type Page } from "@playwright/test";

/** A real click on the menu button: locator.click() first scrolls to where a sticky element would sit, which moves the page. */
const tapMenu = async (page: Page) => {
  const box = (await page.locator(".nav-menu > summary").boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
};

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

test("phone: the menu fills the screen, and closes on Escape, Back, X and after a choice", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/personal/");
  const nav = page.getByRole("navigation", { name: "Sections" });
  const burger = page.locator(".nav-menu > summary");
  await expect(nav).toBeHidden();
  await tapMenu(page);
  await expect(nav.getByRole("link")).toHaveCount(7);
  const panel = await page.locator(".nav-panel").evaluate((el) => el.getBoundingClientRect().bottom);
  expect(Math.round(panel)).toBe(844);
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(burger).toBeFocused();
  await tapMenu(page);
  await page.waitForFunction(() => history.state?.menu);
  await page.goBack(); // the phone's Back button closes the menu and stays on the page
  await expect(nav).toBeHidden();
  await expect(page).toHaveURL(/\/personal\/$/);
  await tapMenu(page);
  await expect(nav).toBeVisible();
  await tapMenu(page);
  await expect(nav).toBeHidden();
  await tapMenu(page);
  await nav.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(nav).toBeHidden();
  await expect(page.locator(".site-nav")).toContainText("Projects");
  await expect(page.locator("#projects h2")).toBeInViewport();
});

test("phone: languages with flags are in the menu, on one screen, and keep the section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/personal/#skills");
  await expect(page.locator(".site-nav")).toContainText("Skills");
  await expect(page.getByRole("navigation", { name: "Language" })).toBeHidden(); // not in the bar
  await tapMenu(page);
  const langs = page.getByRole("navigation", { name: "Language" }).getByRole("link");
  await expect(langs).toHaveCount(3);
  for (const l of await langs.all()) {
    await expect(l).toBeInViewport({ ratio: 1 });
    await expect(l.locator("svg.flag")).toBeVisible();
  }
  await expect(langs.first()).toHaveAttribute("aria-current", "true");
  await page.getByRole("link", { name: "Bahasa Indonesia" }).click();
  await expect(page).toHaveURL(/\/personal\/id\/#skills$/);
});

test("phone: Tab stays inside the open menu, and the page behind does not scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/personal/");
  await tapMenu(page);
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest(".nav-menu"))).toBe(true);
  }
  await page.mouse.move(200, 500);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("laptop: the language button opens a list; Escape and a click elsewhere close it; a choice keeps the section", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/personal/#skills");
  const button = page.locator(".lang-menu > summary");
  const list = page.locator(".lang-menu").getByRole("navigation", { name: "Language" });
  await expect(button).toHaveText("Language: English");
  expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(40);
  await expect(list).toBeHidden();
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(list.getByRole("link")).toHaveCount(3);
  await expect(list.getByRole("link", { name: "English" })).toHaveAttribute("aria-current", "true");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(list).toBeHidden();
  await expect(button).toBeFocused();
  expect(Math.round((await page.locator("#skills").boundingBox())!.y)).toBe(80); // using the bar does not move the page
  await button.click();
  await page.mouse.click(300, 600);
  await expect(list).toBeHidden();
  await button.click();
  await list.getByRole("link", { name: "Bahasa Indonesia" }).click();
  await expect(page).toHaveURL(/\/personal\/id\/#skills$/);
  await expect(button).toContainText("Indonesia");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test("the laptop language list opens and links to every language", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/personal/");
    await page.locator(".lang-menu > summary").click();
    const links = page.locator(".lang-menu a");
    await expect(links.first()).toBeVisible();
    expect(await links.evaluateAll((els) => els.map((a) => a.getAttribute("href")))).toEqual(["/personal/", "/personal/id/", "/personal/zh/"]);
  });

  test("the menu still opens", async ({ page }) => {
    await page.goto("/personal/");
    await page.locator(".nav-menu > summary").click();
    await expect(page.locator(".nav-panel").getByRole("link", { name: "Case study", exact: true })).toBeVisible();
  });
});
