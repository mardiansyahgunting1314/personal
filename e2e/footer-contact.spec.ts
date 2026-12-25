import { expect, test, type Page } from "@playwright/test";

const CV = {
  English: "https://ap.wps.com/cms/docs/d/cbPaesJb7BHx9sfz?platform=pc&refer=copylink&sa=601.1360",
  "Bahasa Indonesia": "https://ap.wps.com/cms/docs/d/cbPaerDjyYensOpo?platform=pc&refer=copylink&sa=601.1360",
  中文: "https://ap.wps.com/cms/docs/d/cbPaeekNjFETYdrQ?platform=pc&refer=copylink&sa=601.1360",
};
const toFooter = async (page: Page) => {
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
};

test("footer inverts the page and shows portrait, signature and links", async ({ page }) => {
  await page.goto("/personal/zh/");
  await toFooter(page);
  await expect(page.locator("html")).toHaveClass(/is-inverted/);
  const footer = page.locator("#contact");
  const portrait = footer.getByRole("img", { name: "Mardiansyah Gunting" });
  await expect(portrait).toHaveAttribute("src", /profile\.webp$/);
  await expect(footer.locator(".signature")).toHaveText("Mardiansyah Gunting");
  await expect(footer.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/mardiansyahgunting168/");
  await expect(footer.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting168");
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
});

test("email is a mailto link, and the case study is followed by a contact block", async ({ page }) => {
  await page.goto("/personal/");
  await toFooter(page);
  await expect(page.locator("#contact").getByRole("link", { name: "mardiansyahgunting1314@gmail.com" })).toHaveAttribute("href", "mailto:mardiansyahgunting1314@gmail.com");
  const cta = page.getByRole("region", { name: "Working on something similar?" });
  await expect(cta.getByRole("link", { name: "Email me" })).toHaveAttribute("href", "mailto:mardiansyahgunting1314@gmail.com");
  await expect(cta.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/mardiansyahgunting168/");
  await expect(page.getByRole("button", { name: "Send a message" })).toHaveCount(0);
  await expect(page.locator("#contact").getByRole("link", { name: "Email me" })).toHaveAttribute("href", "mailto:mardiansyahgunting1314@gmail.com");
});

test("Download CV opens a menu with the CV in all three languages", async ({ page }) => {
  for (const [path, label] of [["/personal/", "Download CV (PDF)"], ["/personal/id/", "Unduh CV (PDF)"], ["/personal/zh/", "下载简历（PDF）"]]) {
    await page.goto(path);
    await toFooter(page);
    const footer = page.locator("#contact");
    const toggle = footer.getByRole("button", { name: label });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(footer.getByRole("link", { name: /^English/ })).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    for (const [name, href] of Object.entries(CV)) {
      const link = footer.getByRole("link", { name: new RegExp(`^${name} \\(`) });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
    }
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.mouse.click(5, 5);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  }
});

test("draw mode is gone: E does nothing and the footer has no press-E button", async ({ page }) => {
  await page.goto("/personal/");
  await page.locator("body").click({ position: { x: 5, y: 5 } });
  await page.keyboard.press("e");
  await expect(page.getByRole("toolbar")).toHaveCount(0);
  await expect(page.locator("#contact kbd")).toHaveCount(0);
});

test("footer content waits for the page to turn dark", async ({ page }) => {
  await page.goto("/personal/");
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(200);
  await expect(page.locator("html")).toHaveClass(/is-inverted/);
  await expect(page.locator("#contact.footer-on")).toHaveCount(0);
  const portraitEarly = await page.locator("#contact .footer-in").first().evaluate((el) => Number(getComputedStyle(el).opacity));
  expect(portraitEarly).toBeLessThan(0.2);
  await expect(page.locator("#contact > div")).toBeVisible();
  await page.waitForTimeout(1800);
  expect(await page.locator("#contact .footer-in").first().evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
  const galleryOpacity = await page.locator("#gallery [data-dive]").evaluateAll((els) => Math.max(...els.map((e) => Number(getComputedStyle(e).opacity))));
  expect(galleryOpacity).toBe(0);
});
