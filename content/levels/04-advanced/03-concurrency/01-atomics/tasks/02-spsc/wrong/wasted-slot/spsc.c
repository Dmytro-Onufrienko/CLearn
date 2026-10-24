#include "spsc.h"

void spsc_init(Spsc *q) {
    atomic_init(&q->head, 0);
    atomic_init(&q->tail, 0);
}

bool spsc_push(Spsc *q, int v) {
    unsigned tail = atomic_load_explicit(&q->tail, memory_order_relaxed);
    unsigned head = atomic_load_explicit(&q->head, memory_order_acquire);
    unsigned next = (tail + 1) % SPSC_CAPACITY;
    if (next == head) return false;
    q->data[tail] = v;
    atomic_store_explicit(&q->tail, next, memory_order_release);
    return true;
}

bool spsc_pop(Spsc *q, int *out) {
    unsigned head = atomic_load_explicit(&q->head, memory_order_relaxed);
    unsigned tail = atomic_load_explicit(&q->tail, memory_order_acquire);
    if (tail == head) return false;
    *out = q->data[head];
    atomic_store_explicit(&q->head, (head + 1) % SPSC_CAPACITY, memory_order_release);
    return true;
}
