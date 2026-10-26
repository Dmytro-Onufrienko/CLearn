#ifndef RING_H
#define RING_H

#include <stddef.h>
#include <stdint.h>

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define RING_CHECK(cond, msg) static_assert(cond, msg)
#elif defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L
#include <stdbool.h>
#define RING_CHECK(cond, msg) _Static_assert(cond, msg)
#else
#include <stdbool.h>
#define RING_CHECK_CAT2(a, b) a##b
#define RING_CHECK_CAT(a, b) RING_CHECK_CAT2(a, b)
#define RING_CHECK(cond, msg) typedef char RING_CHECK_CAT(ring_check_, __LINE__)[(cond) ? 1 : -1]
#endif

#ifndef RING_CAP
#define RING_CAP 16
#endif

RING_CHECK(RING_CAP > 0 && (RING_CAP & (RING_CAP - 1)) == 0, "RING_CAP must be a power of two");

typedef struct {
    int16_t items[RING_CAP];
    size_t head;    /* index of the oldest value */
    size_t count;
} Ring;

static inline void ring_init(Ring *r) {
    r->head = 0;
    r->count = 0;
}

static inline size_t ring_size(const Ring *r) {
    return r->count;
}

static inline bool ring_push(Ring *r, int16_t v) {
    r->items[(r->head + r->count) & (RING_CAP - 1)] = v;
    if (r->count == RING_CAP) r->head = (r->head + 1) & (RING_CAP - 1);
    else r->count++;
    return true;
}

static inline bool ring_pop(Ring *r, int16_t *out) {
    if (r->count == 0) return false;
    *out = r->items[r->head];
    r->head = (r->head + 1) & (RING_CAP - 1);
    r->count--;
    return true;
}

#endif
