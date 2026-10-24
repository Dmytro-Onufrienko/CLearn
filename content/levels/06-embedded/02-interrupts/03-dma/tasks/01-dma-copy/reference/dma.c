#include <stdint.h>
#include "stm32f0xx.h"

void dma_copy(uint32_t *dst, const uint32_t *src, uint16_t n) {
    RCC->AHBENR |= RCC_AHBENR_DMA1EN;
    DMA1_Channel1->CCR = 0;
    DMA1_Channel1->CPAR = (uint32_t)src;
    DMA1_Channel1->CMAR = (uint32_t)dst;
    DMA1_Channel1->CNDTR = n;
    DMA1_Channel1->CCR = DMA_CCR_MEM2MEM | DMA_CCR_PSIZE_1 | DMA_CCR_MSIZE_1 | DMA_CCR_PINC | DMA_CCR_MINC | DMA_CCR_EN;
    while (!(DMA1->ISR & DMA_ISR_TCIF1)) {}
}
