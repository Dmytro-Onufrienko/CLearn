#include <stdio.h>
#include "stm32f0xx.h"

static volatile uint32_t presses;

void EXTI4_15_IRQHandler(void) {
    if (EXTI->PR & EXTI_PR_PR13) {
        EXTI->PR = EXTI_PR_PR13;
        presses++;
    }
}

int main(void) {
    RCC->AHBENR |= RCC_AHBENR_GPIOAEN | RCC_AHBENR_GPIOCEN;
    RCC->APB2ENR |= RCC_APB2ENR_SYSCFGCOMPEN;
    GPIOA->MODER = (GPIOA->MODER & ~GPIO_MODER_MODER5) | GPIO_MODER_MODER5_0;
    SYSCFG->EXTICR[3] = (SYSCFG->EXTICR[3] & ~SYSCFG_EXTICR4_EXTI13) | SYSCFG_EXTICR4_EXTI13_PC;
    EXTI->FTSR |= EXTI_FTSR_TR13;
    EXTI->IMR |= EXTI_IMR_MR13;
    NVIC_EnableIRQ(EXTI4_15_IRQn);
    EXTI->RTSR |= EXTI_RTSR_TR13;
    uint32_t seen = 0;
    for (;;) {
        uint32_t now = presses;
        if (now != seen) {
            seen = now;
            printf("press %lu\n", (unsigned long)now);
        }
        __WFI();
    }
}
