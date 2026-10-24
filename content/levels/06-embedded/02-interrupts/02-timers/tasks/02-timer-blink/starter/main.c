#include "stm32f0xx.h"

void TIM6_DAC_IRQHandler(void) {
}

int main(void) {
    /* TIM6: 1 MHz, 2000 counts, update interrupt */
    for (;;) __WFI();
}
