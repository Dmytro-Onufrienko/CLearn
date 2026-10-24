## Direction

`static volatile uint32_t ticks;` and `void SysTick_Handler(void) { ticks++; }`.

## Key idea

`SysTick_Config(SystemCoreClock / 1000)` — an interrupt once per millisecond.

## Near solution

`void delay_ms(uint32_t ms) { uint32_t start = ticks; while (ticks - start < ms) __WFI(); }` — the difference of unsigned numbers is right even after a wrap.
