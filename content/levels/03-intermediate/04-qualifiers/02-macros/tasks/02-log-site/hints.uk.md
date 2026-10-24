## Напрям

`__func__` має стояти в макросі, а не в допоміжній функції: тоді це ім'я функції, де написано `LOG`.

## Ключова ідея

Зроби формат частиною `...`: `#define LOG(level, ...) log_write(#level, __func__, __VA_ARGS__)` — тоді `LOG(INFO, "boot")` не дає зайвої коми.

## Майже рішення

`static inline void log_write(const char *level, const char *func, const char *fmt, ...) { va_list ap; printf("[%s] %s: ", level, func); va_start(ap, fmt); vprintf(fmt, ap); va_end(ap); putchar('\n'); }`
