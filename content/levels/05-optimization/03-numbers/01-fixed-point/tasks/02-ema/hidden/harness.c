#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

int32_t ema_q16(const int32_t *x, size_t n, int32_t alpha);

int main(void) {
    size_t n;
    long alpha;
    if (scanf("%zu %ld", &n, &alpha) != 2 || n < 1) return 1;
    int32_t *x = malloc(n * sizeof *x);
    if (!x) return 1;
    for (size_t i = 0; i < n; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        x[i] = (int32_t)v;
    }
    clearn_measure_begin();
    int32_t y = ema_q16(x, n, (int32_t)alpha);
    clearn_measure_end();
    printf("%ld %.4f\n", (long)y, y / 65536.0);
    free(x);
    return 0;
}
