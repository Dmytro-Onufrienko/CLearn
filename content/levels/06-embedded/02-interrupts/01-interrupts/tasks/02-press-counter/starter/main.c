#include <stdio.h>
#include "stm32f0xx.h"

static volatile uint32_t presses;

void EXTI4_15_IRQHandler(void) {
}

int main(void) {
    /* EXTI13 on PC13, falling edge; report changes of presses */
    for (;;) __WFI();
}
