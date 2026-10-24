// The STM32F072 emulator through its Node adapter (the browser's code path): firmware compiled with the ARM
// toolchain, CMSIS and LL headers, run on the machine model.
import { afterAll, describe, expect, test } from "vitest";
import type { CompileRequest, Limits, RunRequest } from "../types";
import { createNodeEmulatorRuntime } from "./node";

const TIMEOUT = 300_000;
const LIMITS: Limits = { work: 20_000_000, memoryBytes: 1, outputBytes: 1 << 16, wallMs: 30_000 };
const runtime = createNodeEmulatorRuntime();
afterAll(() => runtime.dispose());

const c = (main: string, extra: CompileRequest["files"] = []): CompileRequest => ({ files: [{ path: "main.c", content: main }, ...extra], language: "c", std: "c11", optimization: "Os" });
async function exec(main: string, request: Partial<RunRequest> = {}) {
  const compiled = await runtime.compile(c(main));
  if (!compiled.ok) throw new Error(compiled.log);
  return runtime.run(compiled.artifact, { stdin: "", limits: LIMITS, ...request });
}

describe("console and program end", () => {
  test(
    "printf and scanf go through USART2; main's return value is the exit code; sizes are measured",
    async () => {
      const result = await exec('#include <stdio.h>\nint main(void) { int a, b; scanf("%d %d", &a, &b); printf("sum %d\\n", a + b); return 7; }', { stdin: "2 40\n" });
      expect(result).toMatchObject({ stdout: "sum 42\n", exitCode: 7, fault: null, metrics: { kind: "emulator" } });
      expect(result.metrics).toMatchObject({ flashBytes: expect.any(Number), ramBytes: expect.any(Number) });
      expect(result.metrics!.flashBytes).toBeGreaterThan(1000);
      expect(result.metrics!.stackPeakBytes).toBeGreaterThan(0);
      expect(result.metrics!.cycles).toBeGreaterThan(0);
    },
    TIMEOUT,
  );

  test(
    "compile errors come back as diagnostics",
    async () => {
      const compiled = await runtime.compile(c("int main(void) {\n  return missing;\n}\n"));
      expect(compiled.ok).toBe(false);
      expect(compiled.diagnostics[0]).toMatchObject({ file: "main.c", line: 2, severity: "error" });
    },
    TIMEOUT,
  );
});

describe("peripherals", () => {
  test(
    "SysTick interrupt toggles PA5: the pin timeline records each change, the interrupt count is kept",
    async () => {
      const result = await exec(`#include "stm32f0xx.h"
volatile uint32_t ticks;
void SysTick_Handler(void) { ticks++; GPIOA->ODR ^= 1u << 5; }
int main(void) {
  RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
  GPIOA->MODER |= GPIO_MODER_MODER5_0;
  SysTick_Config(8000); /* 1 ms at 8 MHz */
  while (ticks < 4) __WFI();
  return 0;
}`);
      expect(result.fault).toBeNull();
      const pa5 = result.observations!.pins.filter((p) => p.pin === "PA5");
      expect(pa5.map((p) => p.level)).toEqual([1, 0, 1, 0]);
      expect(Math.abs(pa5[2]!.cycle - pa5[1]!.cycle - 8000)).toBeLessThanOrEqual(2); // interrupt entry jitter
      expect(result.observations!.interrupts[-1]).toBe(4); // SysTick_IRQn
    },
    TIMEOUT,
  );

  test(
    "the clock tree: PLL to 24 MHz makes a 24000-cycle SysTick period last 1 ms",
    async () => {
      const result = await exec(`#include "stm32f0xx.h"
volatile uint32_t ticks;
void SysTick_Handler(void) { ticks++; GPIOA->BSRR = (ticks & 1) ? GPIO_BSRR_BS_5 : GPIO_BSRR_BR_5; }
int main(void) {
  RCC->CFGR = (RCC->CFGR & ~(RCC_CFGR_PLLSRC | RCC_CFGR_PLLMUL)) | RCC_CFGR_PLLSRC_HSI_DIV2 | RCC_CFGR_PLLMUL6; /* 4 MHz × 6 */
  RCC->CR |= RCC_CR_PLLON;
  while (!(RCC->CR & RCC_CR_PLLRDY)) {}
  RCC->CFGR = (RCC->CFGR & ~RCC_CFGR_SW) | RCC_CFGR_SW_PLL;
  while ((RCC->CFGR & RCC_CFGR_SWS) != RCC_CFGR_SWS_PLL) {}
  RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
  GPIOA->MODER |= GPIO_MODER_MODER5_0;
  SysTick_Config(24000);
  while (ticks < 2) __WFI();
  return 0;
}`);
      expect(result.fault).toBeNull();
      const [on, off] = result.observations!.pins;
      expect(Math.abs(off!.cycle - on!.cycle - 24000)).toBeLessThanOrEqual(2);
    },
    TIMEOUT,
  );

  test(
    "user button PC13 through EXTI: each press enters EXTI4_15_IRQHandler",
    async () => {
      const result = await exec(
        `#include "stm32f0xx.h"
volatile int presses;
void EXTI4_15_IRQHandler(void) { EXTI->PR = EXTI_PR_PR13; presses++; }
int main(void) {
  RCC->AHBENR |= RCC_AHBENR_GPIOCEN;
  RCC->APB2ENR |= RCC_APB2ENR_SYSCFGEN;
  SYSCFG->EXTICR[3] = SYSCFG_EXTICR4_EXTI13_PC;
  EXTI->IMR |= EXTI_IMR_MR13;
  EXTI->FTSR |= EXTI_FTSR_TR13; /* pressed = falling edge */
  NVIC_EnableIRQ(EXTI4_15_IRQn);
  while (presses < 3) __WFI();
  return presses;
}`,
        { board: { buttonPresses: [{ at: 1000, until: 2000 }, { at: 5000, until: 6000 }, { at: 9000, until: 9500 }] } },
      );
      expect(result).toMatchObject({ exitCode: 3, fault: null });
      expect(result.observations!.interrupts[7]).toBe(3);
    },
    TIMEOUT,
  );

  test(
    "thread-local storage works: strtok keeps its state and strtol sets errno",
    async () => {
      const result = await exec(`#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
int main(void) {
  char line[] = "CMD,7,PING";
  char *a = strtok(line, ","), *b = strtok(NULL, ","), *c = strtok(NULL, ",");
  errno = 0;
  long v = strtol("99999999999", NULL, 10);
  printf("%s %s %s %d %d\\n", a, b, c, errno == ERANGE, v == 2147483647L);
  return 0;
}`);
      expect(result).toMatchObject({ stdout: "CMD 7 PING 1 1\n", fault: null });
    },
    TIMEOUT,
  );

  test(
    "a button press on a polled pin does not need SYSCFG's clock",
    async () => {
      const result = await exec(
        `#include "stm32f0xx.h"
int main(void) {
  RCC->AHBENR |= RCC_AHBENR_GPIOCEN;
  while (GPIOC->IDR & GPIO_IDR_13) {}
  return 7;
}`,
        { board: { buttonPresses: [{ at: 1000, until: 2000 }] } },
      );
      expect(result).toMatchObject({ exitCode: 7, fault: null });
    },
    TIMEOUT,
  );

  test(
    "sleeping with an enabled interrupt and no events left idles until the cycle budget ends",
    async () => {
      const result = await exec(
        `#include "stm32f0xx.h"
void EXTI4_15_IRQHandler(void) { EXTI->PR = EXTI_PR_PR13; }
int main(void) {
  RCC->APB2ENR |= RCC_APB2ENR_SYSCFGCOMPEN;
  EXTI->IMR |= EXTI_IMR_MR13;
  NVIC_EnableIRQ(EXTI4_15_IRQn);
  for (;;) __WFI();
}`,
        { limits: { ...LIMITS, work: 100_000 } },
      );
      expect(result.fault).toEqual({ type: "work-limit" });
    },
    TIMEOUT,
  );

  test(
    "ST's LL drivers compile and drive the models",
    async () => {
      const result = await exec(`#include <stdio.h>
#include "stm32f0xx_ll_bus.h"
#include "stm32f0xx_ll_gpio.h"
#include "stm32f0xx_ll_usart.h"
int main(void) {
  LL_AHB1_GRP1_EnableClock(LL_AHB1_GRP1_PERIPH_GPIOA);
  LL_GPIO_SetPinMode(GPIOA, LL_GPIO_PIN_5, LL_GPIO_MODE_OUTPUT);
  LL_GPIO_SetOutputPin(GPIOA, LL_GPIO_PIN_5);
  printf("PA5=%lu\\n", (unsigned long)LL_GPIO_IsOutputPinSet(GPIOA, LL_GPIO_PIN_5));
  while (!LL_USART_IsActiveFlag_TC(USART2)) {}
  return 0;
}`);
      expect(result).toMatchObject({ stdout: "PA5=1\n", exitCode: 0, fault: null });
    },
    TIMEOUT,
  );
});

describe("mistakes a real chip punishes silently are reported", () => {
  test.each([
    ["a peripheral used without its clock", `#include "stm32f0xx.h"\nint main(void) { GPIOB->ODR = 1; return 0; }`, /write of GPIOB while its clock is off: enable it first \(RCC->AHBENR, bit 18\)/],
    ["an address where nothing is mapped", `#include <stdint.h>\nint main(void) { return (int)*(volatile uint32_t *)0x50000000u; }`, /bus fault: read at 0x50000000/],
    ["writing flash at run time", `#include <stdint.h>\nint main(void) { *(volatile uint32_t *)0x08000100u = 1; return 0; }`, /write to flash at 0x8000100/],
    ["sleeping with nothing to wake the core", `#include "stm32f0xx.h"\nint main(void) { __WFI(); return 0; }`, /sleeps in wfi with nothing that could wake it/],
    ["an enabled interrupt without a handler", `#include "stm32f0xx.h"\nint main(void) { NVIC_EnableIRQ(TIM2_IRQn); NVIC_SetPendingIRQ(TIM2_IRQn); for (;;) {} }`, /interrupt 15 .* has no handler/],
  ])("%s", async (_name, main, message) => {
    const result = await exec(main);
    expect(result.exitCode).toBeNull();
    expect(result.fault).toMatchObject({ type: "crash", message: expect.stringMatching(message) });
  }, TIMEOUT);

  test(
    "an endless loop uses up the cycle budget; deep recursion overflows the 16 KB of RAM",
    async () => {
      expect((await exec("int main(void) { for (;;) {} }", { limits: { ...LIMITS, work: 100_000 } })).fault).toEqual({ type: "work-limit" });
      const deep = await exec("#include <stdint.h>\nstatic int f(volatile int n) { volatile uint8_t pad[64]; pad[0] = (uint8_t)n; return n ? f(n - 1) + pad[0] : 0; }\nint main(void) { return f(5000); }");
      expect(deep.fault).toEqual({ type: "stack-overflow" });
    },
    TIMEOUT,
  );
});

test(
  "assembly view (level 5): Thumb instructions without directives; optimization changes the code",
  async () => {
    const source = "int sum(const int *a, int n) {\n  int s = 0;\n  for (int i = 0; i < n; i++) s += a[i];\n  return s;\n}\n";
    const request = (optimization: "O0" | "O2") => ({ files: [{ path: "main.c", content: source }], language: "c" as const, std: "c11", optimization, file: "main.c" });
    const [o0, o2] = [await runtime.assembly(request("O0")), await runtime.assembly(request("O2"))];
    if (!o0.ok || !o2.ok) throw new Error("assembly failed");
    expect(o0.text).toMatch(/^sum:/m);
    expect(o0.text).toMatch(/\bbx\s+lr\b|\bpop\s+\{.*pc\}/);
    expect(o0.text).not.toMatch(/^\s*\.(file|cfi|loc|section)/m);
    expect(o2.text).not.toBe(o0.text); // -O2 unrolls the loop: different (here longer) code
    const broken = await runtime.assembly({ ...request("O0"), files: [{ path: "main.c", content: "int f(void) { return missing; }" }] });
    expect(broken).toMatchObject({ ok: false, log: expect.stringMatching(/undeclared identifier 'missing'/) });
  },
  TIMEOUT,
);
