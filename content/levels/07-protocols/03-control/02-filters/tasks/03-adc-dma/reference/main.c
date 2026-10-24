#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

#define SAMPLES 16
static uint16_t samples[SAMPLES];

int main(void) {
    RCC->APB2ENR |= RCC_APB2ENR_ADCEN;
    RCC->AHBENR |= RCC_AHBENR_DMA1EN;
    ADC1->CR |= ADC_CR_ADCAL;
    while (ADC1->CR & ADC_CR_ADCAL) {}
    ADC1->CR |= ADC_CR_ADEN;
    while (!(ADC1->ISR & ADC_ISR_ADRDY)) {}
    ADC1->CHSELR = ADC_CHSELR_CHSEL0;
    DMA1_Channel1->CPAR = (uint32_t)&ADC1->DR;
    DMA1_Channel1->CMAR = (uint32_t)samples;
    DMA1_Channel1->CNDTR = SAMPLES;
    DMA1_Channel1->CCR = DMA_CCR_MINC | DMA_CCR_PSIZE_0 | DMA_CCR_MSIZE_0 | DMA_CCR_EN;
    ADC1->CFGR1 |= ADC_CFGR1_DMAEN | ADC_CFGR1_CONT;
    ADC1->CR |= ADC_CR_ADSTART;
    while (!(DMA1->ISR & DMA_ISR_TCIF1)) {}
    uint32_t sum = 0;
    for (int i = 0; i < SAMPLES; i++) sum += samples[i];
    uint32_t avg = sum / SAMPLES;
    printf("avg %lu, %lu mV\n", (unsigned long)avg, (unsigned long)(avg * 3300 / 4095));
    return 0;
}
