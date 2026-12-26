import { expect, test } from "@playwright/test";

const CV = {
  English: "https://drive.google.com/file/d/1HlUWfc1PNOKL3MG3rdrqmScSkFpAb0dX/view?usp=sharing",
  "Bahasa Indonesia": "https://drive.google.com/file/d/1alsl42xf8bdtgx1NfzMjb0Ne_HOGY8OM/view?usp=sharing",
  中文: "https://drive.google.com/file/d/1OWe1jtpL_GtDxntHKOy7X8rkOZFO9jqg/view?usp=sharing",
};
const MAIL = "mailto:mardiansyahgunting1314@gmail.com";

test("the footer is one small white line: the year and name, LinkedIn and GitHub", async ({ page }) => {
  for (const width of [360, 768, 1280])
    for (const path of ["/personal/", "/personal/id/", "/personal/zh/"]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await expect(page.locator("main > :last-child")).toHaveAttribute("id", "gallery");
      const footer = page.getByRole("contentinfo");
      await expect(footer.getByRole("link")).toHaveCount(2);
      await expect(footer.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/mardiansyahgunting168/");
      await expect(footer.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314");
      const text = footer.locator("p").first();
      await expect(text).toHaveText(`© ${new Date().getFullYear()} ${path.includes("zh") ? "马尔迪安夏" : "Mardiansyah Gunting"}`);
      expect((await text.boundingBox())!.height).toBeLessThan(26); // one line
      expect((await footer.locator(":scope > div").boundingBox())!.height).toBe(60);
      await expect(footer).toHaveCSS("background-color", "rgb(255, 255, 255)");
    }
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
});

test("email (on phones and tablets), LinkedIn and GitHub are in the hero, and a contact block follows the case study", async ({ page }) => {
  await page.goto("/personal/");
  const hero = page.locator("#about");
  // on a laptop the bar has the email, and the hero's buttons are one line
  for (const width of [1240, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(hero.getByRole("link", { name: "Email me" })).toBeHidden();
    const tops = await hero.locator(".btn:visible").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
    expect(new Set(tops).size).toBe(1);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(hero.getByRole("link", { name: "Email me" })).toHaveAttribute("href", MAIL);
  await expect(hero.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/mardiansyahgunting168/");
  await expect(hero.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314");
  const cta = page.getByRole("region", { name: "Working on something similar?" });
  await expect(cta.getByRole("link", { name: "Email me" })).toHaveAttribute("href", MAIL);
  await expect(cta.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/mardiansyahgunting168/");
});

for (const viewport of [{ width: 360, height: 740 }, { width: 390, height: 844 }, { width: 1280, height: 800 }]) {
  test(`${viewport.width}px: Download CV is on the first screen and offers all three languages`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const [path, label] of [["/personal/", "Download CV (PDF)"], ["/personal/id/", "Unduh CV (PDF)"], ["/personal/zh/", "下载简历（PDF）"]]) {
      await page.goto(path);
      const hero = page.locator("#about");
      const toggle = hero.getByRole("button", { name: label });
      await expect(toggle).toBeInViewport({ ratio: 1 });
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
      for (const [name, href] of Object.entries(CV)) {
        const link = hero.getByRole("link", { name: new RegExp(`^${name} \\(`) });
        await expect(link).toBeInViewport({ ratio: 1 });
        await expect(link).toHaveAttribute("href", href);
        await expect(link).toHaveAttribute("target", "_blank");
      }
      await page.keyboard.press("Escape");
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expect(toggle).toBeFocused();
      await toggle.click();
      await page.mouse.click(5, viewport.height - 5);
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
    }
  });
}

test("phone: the end of the page clears the bar, and the back-to-top button stays off the footer", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/personal/");
  const footer = page.getByRole("contentinfo");
  await footer.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  expect((await footer.boundingBox())!.height).toBeLessThanOrEqual(150);
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 3000);
    await page.waitForTimeout(300);
  }
  const [last, bar] = [(await footer.locator("p").last().boundingBox())!, (await page.locator(".nav-bar").boundingBox())!];
  expect(last.y + last.height).toBeLessThan(bar.y);
  await page.mouse.wheel(0, -60); // scrolling up is what brings the button
  await page.waitForTimeout(500);
  await expect(page.locator(".to-top")).not.toHaveClass(/is-on/);
});

test.describe("after New Year", () => {
  test("the footer year updates without a hydration error", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.clock.install({ time: new Date("2027-01-03T10:00:00Z") });
    await page.goto("/personal/");
    await page.clock.runFor(2000);
    await expect(page.getByRole("contentinfo")).toContainText("© 2027");
    expect(errors).toEqual([]);
  });
});
