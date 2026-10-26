## Напрям

Розмір блоку — заголовок плюс `cap` елементів: `sizeof *log + cap * sizeof log->items[0]`. `realloc(NULL, size)` працює як `malloc`, тож порожній журнал окремо обробляти майже не треба.

## Ключова ідея

Розширюй лише тоді, коли `len == cap`, і одразу вдвічі: так копіювань загалом O(n). Результат `realloc` бери в тимчасову змінну — при `NULL` старий блок ще живий. Новому журналу треба задати `len = 0`.

## Майже рішення

`if (!log || log->len == log->cap) { size_t cap = log ? 2 * log->cap : 4; Log *g = realloc(log, sizeof *g + cap * sizeof g->items[0]); if (!g) return NULL; if (!log) g->len = 0; g->cap = cap; log = g; } log->items[log->len++] = value; return log;`
