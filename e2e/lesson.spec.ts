// The fixture lesson (content/levels/00-fixture, smoke builds only): course tree, Run, editor, navigation, read mark.
import { expect, test } from "@playwright/test";

test("a lesson page: run the example, edit and rerun it, move to the next topic, mark as read", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello");
  await expect(page.getByRole("heading", { level: 1, name: "Hello" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Course" }).getByRole("link", { name: "Loop", exact: true })).toBeVisible();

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

test("the editor: completion from libc data and clang, error squiggles and a human explanation", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello");
  await page.getByRole("button", { name: "Open in editor" }).click();
  await expect(page.locator(".monaco-editor").first()).toBeVisible({ timeout: 60_000 });

  // Completion: "str" offers strlen (reference data); "p." offers the struct's fields (clang).
  const suggestAt = async (code: string, line: number, column: number) => {
    await page.evaluate(
      ({ code, line, column }) => {
        const { editor } = (window as unknown as { monaco: typeof import("monaco-editor") }).monaco;
        const instance = editor.getEditors()[0]!;
        instance.setValue(code);
        instance.setPosition({ lineNumber: line, column });
        instance.focus();
        instance.trigger("test", "editor.action.triggerSuggest", {});
      },
      { code, line, column },
    );
  };
  await suggestAt("#include <string.h>\nint main(void) { return str }\n", 2, 28);
  await expect(page.locator(".suggest-widget").getByText("strlen", { exact: true })).toBeVisible({ timeout: 30_000 });
  await suggestAt("struct P { int width; int height; };\nint main(void) { struct P p; return p. }\n", 2, 39);
  await expect(page.locator(".suggest-widget").getByText("height", { exact: true })).toBeVisible({ timeout: 60_000 });
  await page.keyboard.press("Escape");

  // A compile error: squiggle in the editor and the explanation under the output.
  await page.evaluate(() => (window as unknown as { monaco: typeof import("monaco-editor") }).monaco.editor.getEditors()[0]!.setValue("int main(void) {\n  return count;\n}\n"));
  await page.getByRole("button", { name: "Run" }).click();
  await expect(page.getByText("Unknown name")).toBeVisible({ timeout: 60_000 });
  await expect(page.locator(".squiggly-error")).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Ask AI" })).toBeEnabled();
});

test("search: Ctrl+K, type, Enter opens the topic", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello");
  const input = page.getByRole("combobox", { name: "Search the course" });
  // The shortcut works once the page is hydrated: retry until the dialog opens.
  await expect(async () => {
    await page.keyboard.press("Control+k");
    await expect(input).toBeVisible({ timeout: 1000 });
  }).toPass();
  await input.fill("repeats");
  await expect(page.getByRole("option", { name: /Loop/ })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Loop" })).toBeVisible();
});

test("progress: marks in the course tree, continue where I left off, export and import", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/loop");
  await page.getByRole("button", { name: "Mark as read" }).click();
  await expect(page.getByRole("navigation", { name: "Course" }).getByText("✓")).toBeVisible();
  await page.goto("/en");
  await page.getByRole("link", { name: "Continue where I left off" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Loop" })).toBeVisible();

  await page.goto("/en");
  await expect(page.getByText("Topics read: 1/2 · Tasks solved: 0/2")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export progress to a file" }).click();
  const file = await (await download).path();

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByText("Topics read: 0/2 · Tasks solved: 0/2")).toBeVisible();
  // The file input works once the page is hydrated (WebKit hydrates later after a reload), so the upload is retried.
  await expect(async () => {
    await page.locator("input[type=file]").setInputFiles(file);
    await expect(page.getByRole("status")).toHaveText("Progress imported.", { timeout: 1000 });
  }).toPass({ timeout: 30_000 });
  await expect(page.getByText("Topics read: 1/2 · Tasks solved: 0/2")).toBeVisible();
});

test("assembly view: ARM Thumb code of a lesson block at the chosen optimization level", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello");
  await page.getByRole("button", { name: "Show assembly" }).click();
  const listing = page.locator("pre", { hasText: /^main:/m });
  await expect(listing).toBeVisible({ timeout: 120_000 });
  await expect(page.getByText("ARM Thumb assembly, -O0")).toBeVisible();
  await page.getByLabel("Optimization").selectOption("Os");
  await expect(page.getByText("ARM Thumb assembly, -Os")).toBeVisible();
});
