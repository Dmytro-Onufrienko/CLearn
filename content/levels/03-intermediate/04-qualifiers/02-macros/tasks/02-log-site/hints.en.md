## Direction

`__func__` has to be in the macro, not in the helper function: then it is the name of the function where `LOG` is written.

## Key idea

Make the format part of `...`: `#define LOG(level, ...) log_write(#level, __func__, __VA_ARGS__)` — then `LOG(INFO, "boot")` gives no stray comma.

## Near solution

`static inline void log_write(const char *level, const char *func, const char *fmt, ...) { va_list ap; printf("[%s] %s: ", level, func); va_start(ap, fmt); vprintf(fmt, ap); va_end(ap); putchar('\n'); }`
