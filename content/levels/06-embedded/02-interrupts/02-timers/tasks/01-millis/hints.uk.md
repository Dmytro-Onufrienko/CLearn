## Напрям

`static volatile uint32_t ticks;` і `void SysTick_Handler(void) { ticks++; }`.

## Ключова ідея

`SysTick_Config(SystemCoreClock / 1000)` — переривання раз на мілісекунду.

## Майже рішення

`void delay_ms(uint32_t ms) { uint32_t start = ticks; while (ticks - start < ms) __WFI(); }` — різниця беззнакових чисел правильна й після переповнення.
