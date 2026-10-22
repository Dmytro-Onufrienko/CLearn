// The fixture lesson (content/levels/00-fixture, smoke builds only): course tree, Run, editor, navigation, read mark.
import { expect, test } from "@playwright/test";

test("a lesson page: run the example, edit and rerun it, move to the next topic, mark as read", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello");
  await expect(page.getByRole("heading", { level: 1, name: "Hello" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Course" }).getByRole("link", { name: "Loop" })).toBeVisible();

  await page.getByRole("button", { name: "Run" }).click();
  await expect(page.getByText("Matches the expected output")).toBeVisible({ timeout: 120_000 });

  await page.getByRole("button", { name: "Open in editor" }).click();
  const editor = page.locator(".monaco-editor").first();
  await expect(editor).toBeVisible({ timeout: 60_000 });
  // Through Monaco's own API (its input handling differs per browser); the change must reach the Run button.
  await page.evaluate(() => {
    const monaco = (window as unknown as { monaco: { editor: { getModels(): { setValue(v: string): void }[] } } }).monaco;
    monaco.editor.getModels()[0]!.setValue('#include <stdio.h>\nint main(void) { puts("changed"); return 0; }\n');
  });
  await page.getByRole("button", { name: "Run" }).click();
  await expect(page.getByText("Differs from the expected output")).toBeVisible({ timeout: 60_000 });
  await expect(page.locator("pre", { hasText: /^changed\s*$/ })).toBeVisible();

  await page.getByRole("link", { name: /Next topic: Loop/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Loop" })).toBeVisible();
  await expect(page.getByRole("link", { name: "on the first program" })).toHaveAttribute("href", "/en/learn/fixture/sample/hello");
  await expect(page.getByRole("heading", { name: "If something is unclear" })).toBeVisible();

  await page.getByRole("button", { name: "Mark as read" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "✓ Read" })).toHaveAttribute("aria-pressed", "true");
});
