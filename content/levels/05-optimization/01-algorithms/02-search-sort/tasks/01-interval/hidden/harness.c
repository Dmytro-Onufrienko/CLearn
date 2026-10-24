#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

size_t find_interval(const int32_t *x, size_t n, int32_t v);

int main(void) {
    size_t n;
    int q;
    if (scanf("%zu %d", &n, &q) != 2 || n < 2) return 1;
    int32_t *x = malloc(n * sizeof *x);
    if (!x) return 1;
    for (size_t i = 0; i < n; i++) x[i] = (int32_t)(3 * i);   /* the calibration points */
    for (int k = 0; k < q; k++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        clearn_measure_begin();
        size_t i = find_interval(x, n, (int32_t)v);
        clearn_measure_end();
        printf("%zu\n", i);
    }
    free(x);
    return 0;
}
