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

for (const height of [640, 844])
  test(`phone, ${height} high: the menu's language button opens three links in place, and keeps the section`, async ({ page }) => {
    await page.setViewportSize({ width: height === 640 ? 360 : 390, height });
    await page.goto("/personal/#skills");
    await expect(page.locator(".site-nav")).toContainText("Skills");
    const button = page.locator(".lang-menu.is-inline > summary");
    await expect(button).toBeHidden(); // not in the bar
    await tapMenu(page);
    await expect(button).toHaveText("Language: English");
    await expect(button).toBeInViewport({ ratio: 1 });
    const langs = page.locator(".nav-panel").getByRole("navigation", { name: "Language" }).getByRole("link");
    await expect(langs).toHaveCount(0);
    await button.click();
    await expect(langs).toHaveCount(3);
    for (const l of await langs.all()) {
      await expect(l).toBeInViewport({ ratio: 1 });
      await expect(l.locator("svg.flag")).toBeVisible();
      await expect.poll(async () => (await l.boundingBox())!.height).toBe(48);
    }
    await expect(langs.first()).toHaveAttribute("aria-current", "true");
    // what follows moves down, it is not covered
    const list = (await page.locator(".nav-panel").getByRole("navigation", { name: "Language" }).boundingBox())!;
    expect((await page.locator(".nav-panel .btn-primary").boundingBox())!.y).toBeGreaterThan(list.y + list.height);
    await page.keyboard.press("Escape"); // first the list, then the menu
    await expect(langs).toHaveCount(0);
    await expect(button).toBeFocused();
    await button.click();
    await langs.filter({ hasText: "Indonesia" }).click();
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

for (const [width, height] of [[360, 640], [390, 844], [844, 390], [1024, 768]]) {
  test(`${width}x${height}: the menu's buttons are even, nothing is cut off, and the CV list opens in place`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/personal/");
    await tapMenu(page);
    const panel = page.locator(".nav-panel");
    await page.waitForTimeout(500); // the links slide in
    const boxes = await panel.locator(".btn:not(summary)").evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height), over: e.scrollWidth - e.clientWidth };
      }),
    );
    expect(boxes).toHaveLength(4);
    for (const b of boxes) expect(b).toEqual({ w: boxes[0].w, h: 48, over: 0 });
    expect((await panel.getByRole("navigation", { name: "Sections" }).boundingBox())!.width).toBeLessThanOrEqual(480);
    await panel.getByRole("button", { name: "Download CV" }).click();
    const cvs = panel.locator(".menu-box a[target=_blank]");
    await expect(cvs).toHaveCount(3);
    for (const cv of await cvs.all()) await expect(cv).toBeInViewport({ ratio: 1 });
    const github = panel.getByRole("link", { name: /GitHub/ });
    await page.mouse.move(width / 2, height / 2);
    await page.mouse.wheel(0, 2000);
    await expect(github).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await page.keyboard.press("Escape"); // first the list, then the menu
    await expect(cvs.first()).toBeHidden();
    await expect(github).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
  });
}

for (const lang of ["", "id/", "zh/"])
  test(`phone: the hero's buttons fill two even rows (${lang || "en/"})`, async ({ page }) => {
    for (const width of [360, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/personal/${lang}`);
      const rows = await page.locator("#about .btn").evaluateAll((els) => {
        const by: Record<number, [number, number]> = {};
        for (const r of els.map((e) => e.getBoundingClientRect())) {
          const row = (by[Math.round(r.top)] ??= [r.left, r.right]);
          row[0] = Math.min(row[0], r.left);
          row[1] = Math.max(row[1], r.right);
        }
        return Object.values(by).map((x) => x.map(Math.round));
      });
      expect(rows).toEqual([[20, width - 20], [20, width - 20]]);
    }
  });

test("laptop: the language button opens a list; Escape and a click elsewhere close it; a choice keeps the section", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/personal/#skills");
  const button = page.locator(".lang-menu:not(.is-inline) > summary");
  const list = page.locator(".lang-menu:not(.is-inline)").getByRole("navigation", { name: "Language" });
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
    await page.locator(".lang-menu:not(.is-inline) > summary").click();
    const links = page.locator(".lang-menu:not(.is-inline) a");
    await expect(links.first()).toBeVisible();
    expect(await links.evaluateAll((els) => els.map((a) => a.getAttribute("href")))).toEqual(["/personal/", "/personal/id/", "/personal/zh/"]);
  });

  test("the menu still opens", async ({ page }) => {
    await page.goto("/personal/");
    await page.locator(".nav-menu > summary").click();
    await expect(page.locator(".nav-panel").getByRole("link", { name: "Case study", exact: true })).toBeVisible();
  });
});
