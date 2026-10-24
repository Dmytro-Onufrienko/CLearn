## Напрям

Черга — кільцевий буфер структур з вільними лічильниками: повна — `head − tail == QUEUE_LEN`, порожня — `head == tail`.

## Ключова ідея

Очікування: запам'ятай `start = millis()`, у циклі перевір тайм-аут і спи `__WFI()` — прокинешся від наступного тику SysTick чи нового повідомлення.

## Майже рішення

`while (q->tail == q->head) { if (millis() - start >= timeout_ms) return false; __WFI(); } *m = q->items[q->tail % QUEUE_LEN]; q->tail++; return true;`
