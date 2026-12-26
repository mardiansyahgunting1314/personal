import { expect, test, type Page } from "@playwright/test";

const SIZES = [[768, 1024], [820, 1180], [800, 1280], [1024, 768], [1180, 820]] as const;
const summary = (page: Page) => page.locator(".nav-menu > summary");
const panel = (page: Page) => page.locator(".nav-panel");

for (const lang of ["", "id/", "zh/"])
  test(`the bar stands at the left with names under its icons, and covers nothing (${lang || "en/"})`, async ({ page }) => {
    for (const [width, height] of SIZES) {
      await page.setViewportSize({ width, height });
      await page.goto(`/personal/${lang}`);
      const bar = (await page.locator(".nav-bar").boundingBox())!;
      expect(bar.x).toBe(16);
      expect(bar.y + bar.height / 2).toBeGreaterThanOrEqual(height / 2);
      const tabs = await page.locator(".nav-tab").evaluateAll((els) =>
        els.map((e) => {
          const r = e.getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, w: r.width, over: e.scrollWidth - e.clientWidth, named: (e as HTMLElement).innerText.trim().length > 1 };
        }),
      );
      expect(tabs).toHaveLength(4);
      tabs.forEach((t, i) => {
        expect(t).toMatchObject({ over: 0, named: true });
        expect(Math.min(t.w, t.bottom - t.top)).toBeGreaterThanOrEqual(48);
        if (i) expect(t.top - tabs[i - 1].bottom).toBeGreaterThanOrEqual(8);
      });
      const covered = await page.locator("main :is(a, button, summary, h1, h2, h3, h4, p, img)").evaluateAll((els, right) => els.filter((e) => e.getClientRects().length && e.getBoundingClientRect().left < right).length, bar.x + bar.width);
      expect(covered).toBe(0);
      // the three facts are on the first screen
      expect(await page.locator("#about dl").evaluate((el) => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(height);
      const rows = await page.locator("#about .btn:visible").evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().top))).size);
      expect(rows).toBe(2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });

test("the menu is a panel beside the bar; X, a tap outside, Escape and Back close it, and the page stays where it was", async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto("/personal/");
  await page.mouse.move(500, 600);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(400);
  const at = await page.evaluate(() => scrollY);
  expect(at).toBeGreaterThan(300);
  const ways = [() => summary(page).click(), () => page.mouse.click(780, 60), () => page.keyboard.press("Escape"), () => page.goBack()];
  for (const close of ways) {
    await summary(page).click();
    await expect(panel(page)).toBeVisible();
    await expect(summary(page)).toHaveText(/Close/);
    await page.waitForFunction(() => history.state?.menu);
    await page.waitForTimeout(300);
    const [bar, box] = [(await page.locator(".nav-bar").boundingBox())!, (await panel(page).boundingBox())!];
    expect(Math.round(box.x - bar.x - bar.width)).toBe(8);
    expect(Math.round(box.width)).toBe(380);
    await close();
    await expect(panel(page)).toBeHidden();
    await page.waitForFunction(() => !history.state?.menu);
    expect(await page.evaluate(() => scrollY)).toBe(at);
  }
  await expect(page).toHaveURL(/\/personal\/$/);
});

test("turning the tablet keeps the menu and the section; the menu has every section, and marks the one being read", async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto("/personal/#skills");
  await expect(summary(page)).toHaveClass(/is-here/); // a section that has no place in the bar
  await summary(page).click();
  await expect(panel(page).getByRole("navigation", { name: "Menu" }).getByRole("link")).toHaveCount(7);
  await expect(panel(page).locator(".menu-link[aria-current]")).toHaveText("Skills");
  await page.setViewportSize({ width: 1180, height: 820 });
  await expect(panel(page)).toBeInViewport({ ratio: 1 });
  await panel(page).getByRole("link", { name: "Projects" }).click();
  await expect(panel(page)).toBeHidden();
  await expect.poll(async () => Math.round((await page.locator("#projects").boundingBox())!.y)).toBe(24);
  await expect(page.locator(".nav-tab[aria-current]")).toHaveText("Projects");
});

test("no card is left alone in its row, skill cards of a row are even, and photos open from a grid", async ({ page }) => {
  for (const [width, height] of SIZES) {
    await page.setViewportSize({ width, height });
    await page.goto("/personal/id/");
    const rows = await page.locator("#projects .later").evaluateAll((groups) =>
      groups.slice(1).map((g) => {
        const by: Record<number, number> = {};
        for (const c of [...g.querySelectorAll(".grid > * > [data-project-card]")]) by[Math.round(c.getBoundingClientRect().top)] = (by[Math.round(c.getBoundingClientRect().top)] ?? 0) + 1;
        return Object.values(by);
      }),
    );
    expect(rows).toEqual([[3, 3, 3], [3]]);
    const skills = await page.locator("[data-skill]").evaluateAll((els) => {
      const by: Record<number, Set<number>> = {};
      for (const r of els.map((e) => e.getBoundingClientRect())) (by[Math.round(r.top)] ??= new Set()).add(Math.round(r.height));
      return Object.values(by).map((s) => s.size);
    });
    expect(new Set(skills)).toEqual(new Set([1]));
    await expect(page.locator("#gallery-photos")).toHaveCount(1);
  }
});
