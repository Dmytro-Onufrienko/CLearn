#include "stm32f0xx.h"

static void wait(void) {
    for (volatile int i = 0; i < 500; i++) {}
}

int main(void) {
    RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
    GPIOA->MODER = (GPIOA->MODER & ~GPIO_MODER_MODER5) | GPIO_MODER_MODER5_0;
    for (int i = 0; i < 2; i++) {
        GPIOA->BSRR = GPIO_BSRR_BS_5;
        wait();
        GPIOA->BSRR = GPIO_BSRR_BR_5;
        wait();
    }
    return 0;
}
