import { expect, test, type Page } from "@playwright/test";

const tapMenu = (page: Page) => page.locator(".nav-menu > summary").click();

test("the section bar stays on screen and marks the section being read", async ({ page }) => {
  await page.goto("/personal/id/");
  const nav = page.getByRole("navigation", { name: "Bagian" });
  await nav.getByRole("link", { name: "Pengalaman" }).click();
  await expect(nav.locator("[aria-current]")).toHaveText("Pengalaman");
  // the other sections are under "Lainnya", which is marked while one of them is read
  const more = nav.locator(".bar-menu > summary");
  await more.focus();
  await page.keyboard.press("Enter");
  await expect(nav.locator(".bar-list a")).toHaveText(["Keahlian", "Lokasi", "Catatan Lapangan"]);
  await page.keyboard.press("Escape");
  await expect(more).toBeFocused();
  await more.click();
  await nav.getByRole("link", { name: "Keahlian" }).click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(nav.locator(".bar-list")).toBeHidden();
  await expect(more).toHaveClass(/is-here/);
  // the heading is not hidden under the bar
  const [bar, heading] = await Promise.all([page.locator(".site-nav").boundingBox(), page.locator("#skills h2").boundingBox()]);
  expect(bar!.y).toBe(14);
  expect(heading!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
});

for (const lang of ["", "id/", "zh/"])
  test(`phone: a small bar in the middle of the bottom with three sections and the menu, nothing cut off (${lang || "en/"})`, async ({ page }) => {
    for (const [width, height] of [[320, 640], [360, 740], [390, 844], [844, 390]]) {
      await page.setViewportSize({ width, height });
      await page.goto(`/personal/${lang}`);
      const bar = (await page.locator(".nav-bar").boundingBox())!;
      expect(bar.y + bar.height).toBe(height - 12);
      expect(bar.height).toBe(56);
      expect(Math.abs(bar.x * 2 + bar.width - width)).toBeLessThanOrEqual(1);
      const tabs = await page.locator(".nav-tab").evaluateAll((els) =>
        els.map((e) => {
          const r = e.getBoundingClientRect();
          return { left: r.left, right: r.right, big: r.width >= 48 && r.height >= 48, over: e.scrollWidth - e.clientWidth };
        }),
      );
      expect(tabs).toHaveLength(4);
      for (const t of tabs) expect(t).toMatchObject({ big: true, over: 0 });
      expect(tabs[0].left).toBeGreaterThanOrEqual(bar.x);
      expect(tabs[3].right).toBeLessThanOrEqual(bar.x + bar.width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });

test("phone: the bar goes to a section and marks it, and leaves the screen to an open project", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/personal/");
  const bar = page.locator(".nav-bar");
  await page.getByRole("navigation", { name: "Sections" }).getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator(".nav-tab[aria-current]")).toHaveText("Experience");
  await expect.poll(async () => Math.round((await page.locator("#experience").boundingBox())!.y)).toBe(24);
  await page.locator("#experience [data-role]").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(bar).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(bar).toBeVisible();
});

test("the bar is glass, and solid white for readers who asked for less transparency", async ({ page }) => {
  const cdp = await page.context().newCDPSession(page);
  const look = async (value: string) => {
    await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value }] });
    return page.locator(".nav-bar").evaluate((el) => {
      const c = getComputedStyle(el, "::before");
      return { blur: c.backdropFilter.includes("blur"), white: c.backgroundImage === "none" && c.backgroundColor === "rgb(255, 255, 255)" };
    });
  };
  await page.goto("/personal/");
  expect(await look("no-preference")).toEqual({ blur: true, white: false });
  expect(await look("reduce")).toEqual({ blur: false, white: true });
});

test("phone: the menu fills the screen, and closes on Escape, Back, X and after a choice", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/personal/");
  const nav = page.getByRole("navigation", { name: "Menu" });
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
  await expect(page.locator(".nav-tab[aria-current]")).toHaveText("Projects");
  await expect(page.locator("#projects h2")).toBeInViewport();
});

for (const height of [640, 844])
  test(`phone, ${height} high: the menu's language button opens three links in place, and keeps the section`, async ({ page }) => {
    await page.setViewportSize({ width: height === 640 ? 360 : 390, height });
    await page.goto("/personal/#skills");
    await expect(page.locator(".menu-link[aria-current]")).toHaveText("Skills");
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
    expect(await page.evaluate(() => !!document.activeElement?.closest(".site-nav"))).toBe(true);
  }
  await page.mouse.move(200, 500);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

for (const [width, height] of [[360, 640], [390, 844], [844, 390], [768, 1024]]) {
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
    expect(boxes).toHaveLength(2);
    for (const b of boxes) expect(b).toEqual({ w: boxes[0].w, h: 48, over: 0 });
    expect((await panel.getByRole("navigation", { name: "Menu" }).boundingBox())!.width).toBeLessThanOrEqual(480);
    await panel.getByRole("button", { name: "Download CV" }).click();
    const cvs = panel.locator(".menu-box a[target=_blank]");
    await expect(cvs).toHaveCount(3);
    const clear = async (l: ReturnType<typeof page.locator>) => {
      await expect(l).toBeInViewport({ ratio: 1 });
      const [r, bar] = [(await l.boundingBox())!, (await page.locator(".nav-bar").boundingBox())!];
      return r.y + r.height <= bar.y || r.y >= bar.y + bar.height || r.x >= bar.x + bar.width; // not under the bar
    };
    for (const cv of await cvs.all()) await expect.poll(() => clear(cv)).toBe(true);
    const github = panel.getByRole("link", { name: /GitHub/ });
    await page.mouse.move(width / 2, height / 2);
    await page.mouse.wheel(0, 2000);
    await expect.poll(() => clear(github)).toBe(true);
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
  await expect(button).toHaveText("Language: EN");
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
  expect(Math.round((await page.locator("#skills").boundingBox())!.y)).toBe(92); // using the bar does not move the page
  await button.click();
  await page.mouse.click(300, 600);
  await expect(list).toBeHidden();
  await button.click();
  await list.getByRole("link", { name: "Bahasa Indonesia" }).click();
  await expect(page).toHaveURL(/\/personal\/id\/#skills$/);
  await expect(button).toHaveText("Bahasa: ID");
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
