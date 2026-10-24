## Direction

The port clock is always the first step. This board's console already turns GPIOA on, but firmware must not rely on that: without `RCC_AHBENR_GPIOAEN` the port does not respond.

## Key idea

Change the MODER field with a mask: `(GPIOA->MODER & ~GPIO_MODER_MODER5) | GPIO_MODER_MODER5_0`. On is `GPIOA->BSRR = GPIO_BSRR_BS_5`, off is `GPIO_BSRR_BR_5`.

## Near solution

A delay: `static void wait(void) { for (volatile int i = 0; i < 500; i++) {} }` — `volatile` so the compiler does not remove the loop.
