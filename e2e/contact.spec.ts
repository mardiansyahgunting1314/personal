import { expect, test } from "@playwright/test";

const CV = {
  English: "https://drive.google.com/file/d/1HlUWfc1PNOKL3MG3rdrqmScSkFpAb0dX/view?usp=sharing",
  "Bahasa Indonesia": "https://drive.google.com/file/d/1alsl42xf8bdtgx1NfzMjb0Ne_HOGY8OM/view?usp=sharing",
  中文: "https://drive.google.com/file/d/1OWe1jtpL_GtDxntHKOy7X8rkOZFO9jqg/view?usp=sharing",
};
const MAIL = "mailto:mardiansyahgunting1314@gmail.com";

test("the page ends after the field photos, with no closing block", async ({ page }) => {
  await page.goto("/personal/");
  await expect(page.locator("main > :last-child")).toHaveAttribute("id", "gallery");
  await expect(page.locator("footer")).toHaveCount(0);
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
});

test("email, LinkedIn and GitHub are in the hero, and a contact block follows the case study", async ({ page }) => {
  await page.goto("/personal/");
  const hero = page.locator("#about");
  await expect(hero.getByRole("link", { name: "Email me" })).toHaveAttribute("href", MAIL);
  await expect(hero.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/mardiansyahgunting168/");
  await expect(hero.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/mardiansyahgunting1314");
  const cta = page.getByRole("region", { name: "Working on something similar?" });
  await expect(cta.getByRole("link", { name: "Email me" })).toHaveAttribute("href", MAIL);
  await expect(cta.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/mardiansyahgunting168/");
});

for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 800 }]) {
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
