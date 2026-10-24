#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

enum { IDLE, READY, ALARM, MODES };
static const char *const NAMES[MODES] = { "IDLE", "READY", "ALARM" };
static const uint16_t DUTY[MODES] = { 0, 2000, 6000 };

static volatile uint32_t ms, pressed_at;
static volatile uint8_t pending, changed, mode;
static char report[16];

void EXTI4_15_IRQHandler(void) {
    if (EXTI->PR & EXTI_PR_PR13) {
        EXTI->PR = EXTI_PR_PR13;
        mode = (uint8_t)((mode + 1) % MODES);
        TIM2->CCR1 = DUTY[mode];
        changed = 1;
    }
}

void SysTick_Handler(void) {
    ms++;
    if (pending && ms - pressed_at >= 5) {
        pending = 0;
        if (!(GPIOC->IDR & GPIO_IDR_13)) { /* still pressed after 5 ms: a real press, not a bounce */
            mode = (uint8_t)((mode + 1) % MODES);
            TIM2->CCR1 = DUTY[mode];
            changed = 1;
        }
    }
}

static void report_mode(void) {
    while ((DMA1_Channel4->CCR & DMA_CCR_EN) && !(DMA1->ISR & DMA_ISR_TCIF4)) {}
    int n = snprintf(report, sizeof report, "mode %s\n", NAMES[mode]);
    DMA1_Channel4->CCR = 0;
    DMA1->IFCR = DMA_IFCR_CGIF4;
    DMA1_Channel4->CPAR = (uint32_t)&USART2->TDR;
    DMA1_Channel4->CMAR = (uint32_t)report;
    DMA1_Channel4->CNDTR = (uint16_t)n;
    DMA1_Channel4->CCR = DMA_CCR_DIR | DMA_CCR_MINC | DMA_CCR_EN;
}

int main(void) {
    RCC->AHBENR |= RCC_AHBENR_GPIOAEN | RCC_AHBENR_GPIOCEN | RCC_AHBENR_DMA1EN;
    RCC->APB1ENR |= RCC_APB1ENR_TIM2EN;
    RCC->APB2ENR |= RCC_APB2ENR_SYSCFGCOMPEN;

    MODIFY_REG(GPIOA->MODER, GPIO_MODER_MODER5, GPIO_MODER_MODER5_1);
    MODIFY_REG(GPIOA->AFR[0], GPIO_AFRL_AFSEL5, 2u << GPIO_AFRL_AFSEL5_Pos);
    TIM2->PSC = 0;
    TIM2->ARR = 7999;
    TIM2->CCR1 = 0;
    TIM2->CCMR1 = TIM_CCMR1_OC1M_2 | TIM_CCMR1_OC1M_1;
    TIM2->CCER = TIM_CCER_CC1E;
    TIM2->EGR = TIM_EGR_UG;
    TIM2->CR1 = TIM_CR1_CEN;

    USART2->CR3 |= USART_CR3_DMAT;

    SYSCFG->EXTICR[3] = (SYSCFG->EXTICR[3] & ~SYSCFG_EXTICR4_EXTI13) | SYSCFG_EXTICR4_EXTI13_PC;
    EXTI->FTSR |= EXTI_FTSR_TR13;
    EXTI->IMR |= EXTI_IMR_MR13;
    NVIC_EnableIRQ(EXTI4_15_IRQn);
    SysTick_Config(SystemCoreClock / 1000);

    for (;;) {
        if (changed) {
            changed = 0;
            report_mode();
        }
        __WFI();
    }
}
