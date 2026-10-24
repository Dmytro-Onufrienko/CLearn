#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "readings.h"

int main(void) {
    size_t n;
    long limit;
    if (scanf("%zu %ld", &n, &limit) != 2) return 1;
    Readings r = { malloc((n ? n : 1) * sizeof *r.id), malloc((n ? n : 1) * sizeof *r.value), malloc((n ? n : 1) * sizeof *r.time), n };
    uint16_t *out = malloc((n ? n : 1) * sizeof *out);
    if (!r.id || !r.value || !r.time || !out) return 1;
    for (size_t i = 0; i < n; i++) {
        unsigned id;
        long v;
        unsigned long t;
        if (scanf("%u %ld %lu", &id, &v, &t) != 3) return 1;
        r.id[i] = (uint16_t)id;
        r.value[i] = (int32_t)v;
        r.time[i] = (uint32_t)t;
    }
    clearn_measure_begin();
    size_t k = select_alerts(&r, (int32_t)limit, out);
    clearn_measure_end();
    printf("%zu\n", k);
    for (size_t i = 0; i < k && i < 10; i++) printf(i + 1 < k && i + 1 < 10 ? "%u " : "%u\n", (unsigned)out[i]);
    free(r.id);
    free(r.value);
    free(r.time);
    free(out);
    return 0;
}
