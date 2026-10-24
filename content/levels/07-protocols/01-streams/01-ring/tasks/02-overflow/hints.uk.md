## Напрям

`static volatile uint32_t head, tail, dropped; static volatile uint8_t buf[RING_SIZE];` — `head` змінює лише `ring_put`, `tail` — лише `ring_get`.

## Ключова ідея

Повний — `head - tail == RING_SIZE`: тоді `dropped++` і `return false`, нічого не записуючи.

## Майже рішення

`ring_get`: `if (tail == head) return false; *b = buf[tail % RING_SIZE]; tail++; return true;` — індекс збільшуй **після** читання, щоб записувач не затер комірку.
