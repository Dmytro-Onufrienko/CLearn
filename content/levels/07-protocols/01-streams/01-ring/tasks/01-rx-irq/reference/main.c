#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

#define SIZE 64
static volatile uint8_t buf[SIZE];
static volatile uint32_t head, tail;

void USART2_IRQHandler(void) {
    if (USART2->ISR & USART_ISR_RXNE) {
        uint8_t b = (uint8_t)USART2->RDR;
        if (head - tail < SIZE) buf[head++ % SIZE] = b;
    }
}

int main(void) {
    USART2->CR1 |= USART_CR1_RXNEIE;
    NVIC_EnableIRQ(USART2_IRQn);
    char line[48];
    unsigned n = 0;
    for (;;) {
        while (tail != head) {
            char c = (char)buf[tail++ % SIZE];
            if (c == '\n') {
                line[n] = '\0';
                printf("> %s\n", line);
                n = 0;
            } else if (n < sizeof line - 1) {
                line[n++] = c;
            }
        }
        __WFI();
    }
}
