#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

void ticks_init(void);
uint32_t millis(void);
void delay_ms(uint32_t ms);

int main(void) {
    RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
    GPIOA->MODER = (GPIOA->MODER & ~GPIO_MODER_MODER5) | GPIO_MODER_MODER5_0;
    ticks_init();
    for (int i = 0; i < 4; i++) {
        GPIOA->ODR ^= GPIO_ODR_5;
        delay_ms(5);
    }
    uint32_t t = millis();
    printf("millis in range %d\n", t >= 19 && t <= 25);
    return 0;
}
