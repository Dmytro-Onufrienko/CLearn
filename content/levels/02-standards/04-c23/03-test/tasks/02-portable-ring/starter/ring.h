#ifndef RING_H
#define RING_H

#include <stddef.h>
#include <stdint.h>

#ifndef RING_CAP
#define RING_CAP 16
#endif

static_assert((RING_CAP & (RING_CAP - 1)) == 0, "RING_CAP must be a power of two");

typedef struct {
    int16_t items[RING_CAP];
    size_t head;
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
    (void)r;
    (void)v;
    return false;
}

static inline bool ring_pop(Ring *r, int16_t *out) {
    (void)r;
    (void)out;
    return false;
}

#endif
