#ifndef RING_H
#define RING_H

#include <stddef.h>
#include <stdint.h>

#define RING_CHECK(cond, msg) static_assert(cond, msg)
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
    if (r->count == RING_CAP) return false;
    r->items[(r->head + r->count) & (RING_CAP - 1)] = v;
    r->count++;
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
