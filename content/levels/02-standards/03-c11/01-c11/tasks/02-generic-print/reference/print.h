#ifndef PRINT_H
#define PRINT_H

#include <stdbool.h>
#include <stdio.h>

static inline void print_int(int v) { printf("%d\n", v); }
static inline void print_unsigned(unsigned v) { printf("%u\n", v); }
static inline void print_llong(long long v) { printf("%lld\n", v); }
static inline void print_double(double v) { printf("%.3f\n", v); }
static inline void print_str(const char *v) { printf("\"%s\"\n", v); }
static inline void print_bool(bool v) { puts(v ? "true" : "false"); }

#define PRINT(x) _Generic((x), \
    int: print_int,                \
    unsigned: print_unsigned,      \
    long long: print_llong,        \
    double: print_double,          \
    char *: print_str,             \
    const char *: print_str,       \
    bool: print_bool)(x)

#endif
