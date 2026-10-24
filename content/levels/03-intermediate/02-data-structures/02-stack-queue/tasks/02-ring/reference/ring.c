#include "ring.h"

void ring_init(Ring *r) {
    r->head = r->tail = r->count = 0;
}

bool ring_push(Ring *r, int v) {
    if (r->count == RING_CAPACITY) return false;
    r->data[r->tail] = v;
    r->tail = (r->tail + 1) % RING_CAPACITY;
    r->count++;
    return true;
}

bool ring_pop(Ring *r, int *out) {
    if (r->count == 0) return false;
    *out = r->data[r->head];
    r->head = (r->head + 1) % RING_CAPACITY;
    r->count--;
    return true;
}

unsigned ring_size(const Ring *r) {
    return r->count;
}
