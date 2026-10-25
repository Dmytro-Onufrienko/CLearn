// Accessibility (NFR-7, G8-02): axe-core WCAG 2.x A/AA rules, contrast included, on every kind of page in both
// themes, plus the states that only appear after an action (verdict, hints, AI drawer, search dialog).
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const audit = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return violations.map((v) => `${v.id}: ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`);
};

const PAGES = ["/en", "/uk", "/en/learn/fixture/sample/hello", "/en/learn/fixture/sample/hello/tasks/sum-n", "/en/not-a-page"];

for (const theme of ["dark", "light", "evening"] as const) {
  test(`pages pass axe in the ${theme} theme`, async ({ page }) => {
    // The evening run also uses the readable font with large, wide text: the layout must hold with all of them.
    await page.addInitScript((t) => {
      localStorage.setItem("theme", t);
      if (t === "evening") Object.entries({ font: "readable", size: "l", spacing: "wide" }).forEach(([k, v]) => localStorage.setItem(k, v));
    }, theme);
    for (const path of PAGES) {
      await page.goto(path);
      await expect(page.locator("main")).toBeVisible();
      expect(await audit(page), path).toEqual([]);
    }
  });
}

test("the password page passes axe", async ({ browser }) => {
  const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  const page = await context.newPage();
  await page.goto("/en/access");
  expect(await audit(page)).toEqual([]);
  await context.close();
});

for (const theme of ["dark", "light", "evening"] as const) test(`states after actions pass axe in the ${theme} theme: verdict, hints, AI drawer, search`, async ({ page }) => {
  await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
  await page.goto("/en/learn/fixture/sample/hello/tasks/sum-n");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("[data-verdict]")).toBeVisible({ timeout: 120_000 });
  await page.getByRole("button", { name: /Show hint 1/ }).click();
  expect(await audit(page)).toEqual([]);

  await page.getByRole("button", { name: "AI", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "AI assistant" })).toBeVisible();
  expect(await audit(page)).toEqual([]);
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Search" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await audit(page)).toEqual([]);
});
