#include "stm32f0xx.h"

void TIM6_DAC_IRQHandler(void) {
    TIM6->SR = ~TIM_SR_UIF;
    GPIOA->ODR ^= GPIO_ODR_5;
}

int main(void) {
    RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
    RCC->APB1ENR |= RCC_APB1ENR_TIM6EN;
    GPIOA->MODER = (GPIOA->MODER & ~GPIO_MODER_MODER5) | GPIO_MODER_MODER5_0;
    TIM6->PSC = 7;
    TIM6->ARR = 1999;
    TIM6->EGR = TIM_EGR_UG;
    TIM6->SR = 0;
    TIM6->DIER = TIM_DIER_UIE;
    NVIC_EnableIRQ(TIM6_DAC_IRQn);
    TIM6->CR1 = TIM_CR1_CEN;
    for (;;) __WFI();
}
