#ifndef STATS_H
#define STATS_H

#include <stddef.h>
#include <stdint.h>

static inline int32_t sum(const int32_t *a, size_t n) {
    int32_t s = 0;
    for (size_t i = 0; i < n; i++) s += a[i];
    return s;
}

static inline size_t count_above(const int32_t *a, size_t n, int32_t limit) {
    size_t c = 0;
    for (size_t i = 0; i < n; i++) c += a[i] > limit;
    return c;
}

static inline void scale(int32_t *a, size_t n, int32_t k) {
    for (size_t i = 0; i < n; i++) a[i] *= k;
}

#endif
