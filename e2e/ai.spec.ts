// The AI chat with every provider down (the e2e server has no AI keys): the drawer says so, the page keeps working.
import { expect, test } from "@playwright/test";

test("the AI drawer: keyboard open and close, a short message when no provider answers, the lesson unaffected", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello");
  const toggle = page.getByRole("button", { name: "AI", exact: true });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  // The shortcut works once the page is hydrated; until then the key press does nothing, so it is retried.
  const drawer = page.getByRole("dialog", { name: "AI assistant" });
  await expect(async () => {
    if (!(await drawer.isVisible())) await page.keyboard.press("Alt+Shift+KeyA");
    await expect(drawer).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 30_000 });
  const input = drawer.getByRole("textbox", { name: "A question about the lesson or your code" });
  await expect(input).toBeFocused();

  await input.fill("What does puts do?");
  await input.press("Enter");
  await expect(drawer.getByText("What does puts do?")).toBeVisible();
  await expect(drawer.getByText("The AI assistant is unavailable right now.", { exact: false })).toBeVisible({ timeout: 30_000 });

  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(toggle).toBeFocused();

  await page.getByRole("button", { name: "Run" }).click();
  await expect(page.getByText("Matches the expected output")).toBeVisible({ timeout: 120_000 });
});
