## Direction

`static char entries[LOG_CAPACITY][32]; static size_t count;` — message k is stored in slot `k % LOG_CAPACITY`.

## Key idea

The oldest kept one is number `count - LOG_CAPACITY` (or 0 if there are fewer messages). Print from it to `count - 1`, using slot `i % LOG_CAPACITY`.

## Near solution

`size_t first = count > LOG_CAPACITY ? count - LOG_CAPACITY : 0; for (size_t i = first; i < count; i++) printf("#%zu %s\n", i + 1, entries[i % LOG_CAPACITY]);`
