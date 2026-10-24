#include "spsc.h"

void spsc_init(Spsc *q) {
    atomic_init(&q->head, 0);
    atomic_init(&q->tail, 0);
}

bool spsc_push(Spsc *q, int v) {
    return false;
}

bool spsc_pop(Spsc *q, int *out) {
    return false;
}
