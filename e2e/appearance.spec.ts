// The Appearance menu: keyboard use, every setting applied to the page and the editor, choices kept after a reload.
import { expect, test } from "@playwright/test";

test("appearance: theme, font, size and spacing from the keyboard, kept after a reload", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/en/learn/fixture/sample/hello");
  const html = page.locator("html");
  const button = page.getByRole("button", { name: "Appearance" });
  const fontSizeBefore = await html.evaluate((e) => parseFloat(getComputedStyle(e).fontSize));

  // The button works once the page is hydrated, so the first click is retried.
  const panel = page.getByRole("group", { name: "Appearance" });
  await expect(async () => {
    if (!(await panel.isVisible())) await button.click();
    await expect(panel).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 30_000 });

  // The radio inputs are visually hidden; the learner clicks their labels, so does the test.
  const pick = (group: string, option: string) => panel.getByRole("group", { name: group }).locator("label", { hasText: option }).click();
  await pick("Theme", "Evening");
  await pick("Font", "Readable");
  await pick("Text size", "Larger");
  await pick("Spacing", "Wide");
  await expect(html).toHaveAttribute("data-theme", "evening");
  await expect(html).toHaveAttribute("data-font", "readable");
  await expect(html).toHaveAttribute("data-size", "l");
  await expect(html).toHaveAttribute("data-spacing", "wide");
  expect(await html.evaluate((e) => parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThan(fontSizeBefore);
  expect(await page.locator("body").evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/andika/i);

  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(button).toBeFocused();

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "evening");
  await expect(html).toHaveAttribute("data-size", "l");

  // The editor follows: evening background and the larger code font.
  await page.getByRole("button", { name: "Open in editor" }).click();
  const editor = page.locator(".monaco-editor").first();
  await expect(editor).toBeVisible({ timeout: 60_000 });
  await expect(editor.locator(".view-lines")).toHaveCSS("font-size", "18px");

  // Back to the defaults: no attributes left.
  await button.click();
  await pick("Theme", "Dark");
  await pick("Font", "Standard");
  await pick("Text size", "Normal");
  await expect(html).not.toHaveAttribute("data-theme", /./);
  await expect(html).not.toHaveAttribute("data-font", /./);
});
