## Direction

The queue is a ring buffer of structures with free-running counters: full means `head − tail == QUEUE_LEN`, empty `head == tail`.

## Key idea

The wait: remember `start = millis()`, check the timeout in a loop and sleep in `__WFI()` — you wake on the next SysTick tick or a new message.

## Near solution

`while (q->tail == q->head) { if (millis() - start >= timeout_ms) return false; __WFI(); } *m = q->items[q->tail % QUEUE_LEN]; q->tail++; return true;`
