#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include "stm32f0xx.h"

void dma_copy(uint32_t *dst, const uint32_t *src, uint16_t n);

static uint32_t src[32], dst[32];

int main(void) {
    for (int i = 0; i < 32; i++) src[i] = 0x9E3779B9u * (uint32_t)(i + 1);
    dma_copy(dst, src, 32);
    printf("copied %d, tc %d, left %lu\n", memcmp(dst, src, sizeof src) == 0, (DMA1->ISR & DMA_ISR_TCIF1) != 0, (unsigned long)DMA1_Channel1->CNDTR);
    return 0;
}
