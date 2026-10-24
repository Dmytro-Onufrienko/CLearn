#include "stm32f0xx.h"

void uart_puts(const char *s) {
    /* wait for TXE, write TDR, for every byte and a final '\n' */
}
