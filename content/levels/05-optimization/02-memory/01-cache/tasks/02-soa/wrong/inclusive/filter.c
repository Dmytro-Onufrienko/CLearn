#include "readings.h"

size_t select_alerts(const Readings *r, int32_t limit, uint16_t *out) {
    size_t k = 0;
    for (size_t i = 0; i < r->n; i++) {
        int32_t v = r->value[i];
        if (v >= limit || v <= -limit) out[k++] = r->id[i];
    }
    return k;
}
