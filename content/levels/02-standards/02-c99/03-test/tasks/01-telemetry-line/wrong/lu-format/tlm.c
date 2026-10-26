#include <inttypes.h>
#include <stdio.h>

#include "tlm.h"

/* Appends to buf at position *pos (clamped to cap) and adds the full length to *pos. */
#define PUT(...)                                                                         \
    do {                                                                                 \
        size_t at_ = *pos < cap ? *pos : cap;                                            \
        int n_ = snprintf(cap ? buf + at_ : buf, cap ? cap - at_ : 0, __VA_ARGS__);      \
        if (n_ > 0) *pos += (size_t)n_;                                                  \
    } while (0)

static void put_all(char *buf, size_t cap, size_t *pos, const Tlm *t) {
    PUT("t=%u temp=%" PRId8 " n=%" PRIu16 " [", (unsigned)t->time_us, t->temp, t->count);
    for (uint16_t i = 0; i < t->count; i++) PUT(i ? ",%" PRId16 : "%" PRId16, t->values[i]);
    PUT("]");
}

int tlm_format(char *buf, size_t cap, const Tlm *t) {
    size_t pos = 0;
    put_all(buf, cap, &pos, t);
    return (int)pos;
}
