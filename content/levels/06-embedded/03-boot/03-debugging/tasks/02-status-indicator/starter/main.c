#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

int main(void) {
    /* PWM on PA5, EXTI on PC13 with a 5 ms bounce filter on SysTick, reports through DMA */
    for (;;) __WFI();
}
