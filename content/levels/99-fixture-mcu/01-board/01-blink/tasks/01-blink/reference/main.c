#include "stm32f0xx.h"

void SysTick_Handler(void) { GPIOA->ODR ^= 1u << 5; }

int main(void) {
    RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
    GPIOA->MODER |= GPIO_MODER_MODER5_0;
    SysTick_Config(8000);
    for (;;) __WFI();
}
