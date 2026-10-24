#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "stats.h"

/* The API contract: these assignments compile only with exactly these signatures. */
static int32_t (*const sum_fn)(const int32_t *, size_t) = sum;
static size_t (*const count_fn)(const int32_t *, size_t, int32_t) = count_above;
static void (*const scale_fn)(int32_t *, size_t, int32_t) = scale;

static const int32_t CALIBRATION[] = { 5, -3, 12, 7 };

int main(void) {
    int n;
    long k;
    if (scanf("%d %ld", &n, &k) != 2) return 1;
    int32_t *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        a[i] = (int32_t)v;
    }
    clearn_measure_begin();
    printf("%ld %zu\n", (long)sum_fn(CALIBRATION, 4), count_fn(CALIBRATION, 4, 6));
    scale_fn(a, (size_t)n, (int32_t)k);
    printf("%ld %zu\n", (long)sum_fn(a, (size_t)n), count_fn(a, (size_t)n, 15));
    clearn_measure_end();
    free(a);
    return 0;
}
