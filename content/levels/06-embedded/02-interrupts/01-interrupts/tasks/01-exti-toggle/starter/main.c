#include "stm32f0xx.h"

void EXTI4_15_IRQHandler(void) {
    /* clear the flag, toggle PA5 */
}

int main(void) {
    /* clocks, PA5 output, EXTI13 on port C, falling edge, NVIC */
    for (;;) __WFI();
}
