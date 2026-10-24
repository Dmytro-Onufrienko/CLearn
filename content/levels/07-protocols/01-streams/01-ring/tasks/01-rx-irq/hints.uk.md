## Напрям

Буфер — `static volatile uint8_t buf[64]` і два вільні лічильники `head` (пише обробник) і `tail` (пише головний цикл).

## Ключова ідея

Обробник: `if (USART2->ISR & USART_ISR_RXNE) { uint8_t b = USART2->RDR; if (head - tail < 64) buf[head++ % 64] = b; }`.

## Майже рішення

Головний цикл: `while (tail != head) { char c = buf[tail++ % 64]; … }`, потім `__WFI();`. Рядок збирай у локальний масив і друкуй, коли прийшов `'\n'`.
