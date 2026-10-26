## Direction

The block size is the header plus `cap` elements: `sizeof *log + cap * sizeof log->items[0]`. `realloc(NULL, size)` works like `malloc`, so the empty log needs almost no special handling.

## Key idea

Grow only when `len == cap`, and twice as large at once: then the copies total O(n). Take the result of `realloc` into a temporary — on `NULL` the old block is still alive. A new log needs `len = 0`.

## Near solution

`if (!log || log->len == log->cap) { size_t cap = log ? 2 * log->cap : 4; Log *g = realloc(log, sizeof *g + cap * sizeof g->items[0]); if (!g) return NULL; if (!log) g->len = 0; g->cap = cap; log = g; } log->items[log->len++] = value; return log;`
