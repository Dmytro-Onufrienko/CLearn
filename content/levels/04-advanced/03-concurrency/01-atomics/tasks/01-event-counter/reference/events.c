#include <stdatomic.h>

#include "events.h"

static atomic_uint pending;
static atomic_uint total;

void event_record(void) {
    atomic_fetch_add_explicit(&pending, 1, memory_order_relaxed);
    atomic_fetch_add_explicit(&total, 1, memory_order_relaxed);
}

unsigned event_take(void) {
    return atomic_exchange(&pending, 0);
}

unsigned event_total(void) {
    return atomic_load_explicit(&total, memory_order_relaxed);
}
