## Direction

Break it into familiar parts: PWM (the PWM task), EXTI (the interrupt button), SysTick (milliseconds), DMA to the UART. The mode is a variable; changing it is a write to `TIM2->CCR1`.

## Key idea

The bounce filter: the EXTI handler only records the edge time and sets a "waiting" flag; the SysTick handler checks `GPIOC->IDR` 5 ms later and only then changes the mode.

## Near solution

In `SysTick_Handler`: `if (pending && ms - pressed_at >= 5) { pending = 0; if (!(GPIOC->IDR & GPIO_IDR_13)) { mode = (mode + 1) % 3; TIM2->CCR1 = DUTY[mode]; changed = 1; } }`. The main loop, on `changed`, formats the line into a `static` buffer and starts DMA after waiting for the previous transfer to finish.
