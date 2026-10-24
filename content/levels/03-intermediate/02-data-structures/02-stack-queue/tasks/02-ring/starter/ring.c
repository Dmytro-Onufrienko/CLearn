#include "ring.h"

void ring_init(Ring *r) {
    r->head = r->tail = r->count = 0;
}

bool ring_push(Ring *r, int v) {
    return false;
}

bool ring_pop(Ring *r, int *out) {
    return false;
}

unsigned ring_size(const Ring *r) {
    return 0;
}
