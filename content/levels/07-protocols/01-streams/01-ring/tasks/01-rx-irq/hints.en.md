## Direction

The buffer is `static volatile uint8_t buf[64]` and two free-running counters, `head` (written by the handler) and `tail` (written by the main loop).

## Key idea

The handler: `if (USART2->ISR & USART_ISR_RXNE) { uint8_t b = USART2->RDR; if (head - tail < 64) buf[head++ % 64] = b; }`.

## Near solution

The main loop: `while (tail != head) { char c = buf[tail++ % 64]; … }`, then `__WFI();`. Assemble the line in a local array and print it when `'\n'` arrives.
