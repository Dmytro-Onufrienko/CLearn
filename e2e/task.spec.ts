// Fixture tasks (content/levels/00-fixture, smoke builds only): judge in the browser, verdicts, metrics, hints, solution.
import { expect, test, type Page } from "@playwright/test";

const setCode = (page: Page, code: string) =>
  page.evaluate((code) => (window as unknown as { monaco: typeof import("monaco-editor") }).monaco.editor.getEditors()[0]!.setValue(code), code);

test("stdin task: wrong answer shows the failing example, the right one is accepted with complexity, then the reference opens", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello/tasks/sum-n");
  await expect(page.getByRole("heading", { level: 1, name: "Sum of n numbers" })).toBeVisible();
  await expect(page.getByText("The reference and its explanation appear after your first accepted solution.")).toBeVisible();
  await expect(page.locator(".monaco-editor").first()).toBeVisible({ timeout: 60_000 });

  await setCode(page, '#include <stdio.h>\nint main(void) { puts("6"); return 0; }\n');
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("[data-verdict=WA]")).toBeVisible({ timeout: 120_000 });
  await expect(page.getByText("Test 2: Wrong answer")).toBeVisible();

  const solution = '#include <stdio.h>\nint main(void) { int n; scanf("%d", &n); long long s = 0; for (int i = 0; i < n; i++) { int x; scanf("%d", &x); s += x; } printf("%lld\\n", s); return 0; }\n';
  await setCode(page, solution);
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("[data-verdict=AC]")).toBeVisible({ timeout: 180_000 });
  await expect(page.getByText(/Time: Yours: O\(n\) — as ideal · Ideal: O\(n\)/)).toBeVisible();
  await expect(page.getByText("One variable and one pass: O(n) time, O(1) memory.")).toBeVisible();

  await page.getByRole("button", { name: "Show hint 1" }).click();
  await expect(page.getByText("1. Direction")).toBeVisible();
  await expect(page.getByRole("button", { name: "Show hint 2" })).toBeVisible();
  await page.reload();
  await expect(page.getByText("1. Direction")).toBeVisible(); // remembered
});

test("function task: a hidden test fails without revealing its data; own input runs through the hidden harness", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello/tasks/array-max");
  await expect(page.locator(".monaco-editor").first()).toBeVisible({ timeout: 60_000 });
  await expect(page.getByRole("tab", { name: "max.h (read-only)" })).toBeVisible(); // a provided file, shown read-only
  await setCode(page, "#include \"max.h\"\nint max_of(const int *a, int n) {\n    int m = 0;\n    for (int i = 0; i < n; i++) if (a[i] > m) m = a[i];\n    return m;\n}\n");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("[data-verdict=WA]")).toBeVisible({ timeout: 120_000 });
  await expect(page.getByText("Hidden test 1: Wrong answer")).toBeVisible();
  await expect(page.getByText("-4 -2 -9")).toHaveCount(0);

  await page.getByText("Run with my input").first().click();
  await page.getByLabel("My input").fill("2\n4 9\n");
  await page.getByRole("button", { name: "Run with my input" }).click();
  await expect(page.locator("pre", { hasText: /^9\s*$/ })).toBeVisible({ timeout: 60_000 });
});

test("embedded task on the STM32 emulator: the pin timeline is checked; a wrong period gets WA with the reason", async ({ page }) => {
  await page.goto("/en/learn/fixture-mcu/board/blink/tasks/blink");
  await expect(page.locator(".monaco-editor").first()).toBeVisible({ timeout: 60_000 });
  const firmware = (cycles: number) =>
    `#include "stm32f0xx.h"\nvoid SysTick_Handler(void) { GPIOA->ODR ^= 1u << 5; }\nint main(void) { RCC->AHBENR |= RCC_AHBENR_GPIOAEN; GPIOA->MODER |= GPIO_MODER_MODER5_0; SysTick_Config(${cycles}); for (;;) __WFI(); }\n`;
  await setCode(page, firmware(4000));
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("[data-verdict=WA]")).toBeVisible({ timeout: 120_000 });
  await expect(page.getByText(/PA5 changes every 399\d cycles, expected 8000 \(1 ms\)/)).toBeVisible();
  await setCode(page, firmware(8000));
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("[data-verdict=AC]")).toBeVisible({ timeout: 120_000 });
});
