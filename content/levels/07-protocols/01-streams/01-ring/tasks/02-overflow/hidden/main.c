#include <stdio.h>
#include "stm32f0xx.h"

#include "ring.h"

void USART2_IRQHandler(void) {
    if (USART2->ISR & USART_ISR_RXNE) ring_put((uint8_t)USART2->RDR);
}

int main(void) {
    USART2->CR1 |= USART_CR1_RXNEIE;
    NVIC_EnableIRQ(USART2_IRQn);
    for (volatile int i = 0; i < 20000; i++) {}   /* busy elsewhere: the whole message arrives meanwhile */
    uint8_t b;
    printf("got \"");
    while (ring_get(&b)) putchar(b == '\n' ? '/' : b);
    printf("\" dropped %lu\n", (unsigned long)ring_dropped());
    return 0;
}
