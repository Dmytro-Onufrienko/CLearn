#include <stdio.h>
#include "stm32f0xx.h"

void pins_init(void);

int main(void) {
    /* leftovers of an earlier configuration */
    GPIOA->MODER |= GPIO_MODER_MODER6 | GPIO_MODER_MODER7_0 | GPIO_MODER_MODER8;
    GPIOA->PUPDR |= GPIO_PUPDR_PUPDR8_1;
    pins_init();
    printf("MODER %08lx\nPUPDR %08lx\n", (unsigned long)GPIOA->MODER, (unsigned long)GPIOA->PUPDR);
    return 0;
}
