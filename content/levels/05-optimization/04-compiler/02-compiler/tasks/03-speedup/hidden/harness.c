#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "analyze.h"

int main(void) {
    size_t n;
    long t;
    if (scanf("%zu %ld", &n, &t) != 2 || n < 1) return 1;
    int32_t *x = malloc(n * sizeof *x);
    if (!x) return 1;
    for (size_t i = 0; i < n; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        x[i] = (int32_t)v;
    }
    Report r;
    clearn_measure_begin();
    analyze(x, n, (int32_t)t, &r);
    clearn_measure_end();
    printf("alerts %zu first %ld mean %.2f\n", r.alerts, r.first, r.mean);
    free(x);
    return 0;
}
