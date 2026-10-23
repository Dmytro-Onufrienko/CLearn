## Direction

SysTick_Config takes the period in cycles.

## Key idea

1 ms at 8 MHz is 8000 cycles.

## Near solution

In SysTick_Handler toggle `GPIOA->ODR ^= 1u << 5`.
