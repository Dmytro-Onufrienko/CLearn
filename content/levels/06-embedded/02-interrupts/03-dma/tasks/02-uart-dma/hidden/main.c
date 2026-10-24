#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

void uart_dma_send(const char *s, uint16_t n);
bool uart_dma_busy(void);

static const char first[] = "telemetry frame 1\n";
static const char second[] = "telemetry frame 2\n";

int main(void) {
    uart_dma_send(first, sizeof first - 1);
    while (uart_dma_busy()) {}
    uart_dma_send(second, sizeof second - 1);
    while (uart_dma_busy()) {}
    printf("dma %d, channel memory %d\n", (DMA1->ISR & DMA_ISR_TCIF4) != 0, DMA1_Channel4->CMAR == (uint32_t)second);
    return 0;
}
