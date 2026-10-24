#include <stdbool.h>
#include <stdint.h>
#include "stm32f0xx.h"

void uart_dma_send(const char *s, uint16_t n) {
    RCC->AHBENR |= RCC_AHBENR_DMA1EN;
    USART2->CR3 |= USART_CR3_DMAT;
    DMA1_Channel4->CCR = 0;
    DMA1->IFCR = DMA_IFCR_CGIF4;
    DMA1_Channel4->CPAR = (uint32_t)&USART2->TDR;
    DMA1_Channel4->CMAR = (uint32_t)s;
    DMA1_Channel4->CNDTR = n;
    DMA1_Channel4->CCR = DMA_CCR_DIR | DMA_CCR_MINC | DMA_CCR_EN;
}

bool uart_dma_busy(void) {
    return (DMA1_Channel4->CCR & DMA_CCR_EN) && !(DMA1->ISR & DMA_ISR_TCIF4);
}
