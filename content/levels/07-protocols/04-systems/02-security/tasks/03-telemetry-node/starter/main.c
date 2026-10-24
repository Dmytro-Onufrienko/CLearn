#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include "stm32f0xx.h"

int main(void) {
    /* RXNE interrupt into a ring buffer; parse $CMD lines; answer PING, TEMP, STAT */
    for (;;) __WFI();
}
