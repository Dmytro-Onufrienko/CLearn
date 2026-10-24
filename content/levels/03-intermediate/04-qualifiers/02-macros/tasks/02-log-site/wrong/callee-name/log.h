#ifndef LOG_H
#define LOG_H

#include <stdarg.h>
#include <stdio.h>

static inline void log_write(const char *level, const char *fmt, ...) {
    va_list ap;
    printf("[%s] %s: ", level, __func__);
    va_start(ap, fmt);
    vprintf(fmt, ap);
    va_end(ap);
    putchar('\n');
}

#define LOG(level, ...) log_write(#level, __VA_ARGS__)

#endif
