#include "stm32f0xx.h"

static void uart_putc(char c) {
    while (!(USART1->ISR & USART_ISR_TXE)) {}
    USART1->TDR = (uint8_t)c;
}

void uart_puts(const char *s) {
    while (*s) uart_putc(*s++);
    uart_putc('\n');
}
