#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

void USART2_IRQHandler(void) {
}

int main(void) {
    /* RXNE interrupt into a ring buffer, lines in the main loop */
    for (;;) __WFI();
}
