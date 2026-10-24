## Direction

`static volatile uint32_t head, tail, dropped; static volatile uint8_t buf[RING_SIZE];` — `head` is changed only by `ring_put`, `tail` only by `ring_get`.

## Key idea

Full means `head - tail == RING_SIZE`: then `dropped++` and `return false`, writing nothing.

## Near solution

`ring_get`: `if (tail == head) return false; *b = buf[tail % RING_SIZE]; tail++; return true;` — increment the index **after** reading so the writer cannot overwrite the slot.
