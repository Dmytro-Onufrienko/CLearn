#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

int main(void) {
    char line[48];
    unsigned n = 0;
    for (;;) {
        if (!(USART2->ISR & USART_ISR_RXNE)) continue;
        char c = (char)USART2->RDR;
        if (c == '\n') {
            line[n] = '\0';
            printf("> %s\n", line);
            n = 0;
        } else if (n < sizeof line - 1) {
            line[n++] = c;
        }
    }
}
