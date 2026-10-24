#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

void window_max(const int32_t *a, size_t n, size_t k, int32_t *out);

int main(void) {
    size_t n, k;
    if (scanf("%zu %zu", &n, &k) != 2 || k < 1 || k > n) return 1;
    int32_t *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (size_t i = 0; i < n; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        a[i] = (int32_t)v;
    }
    size_t m = n - k + 1;
    int32_t *out = malloc(m * sizeof *out);
    if (!out) return 1;
    clearn_measure_begin();
    window_max(a, n, k, out);
    clearn_measure_end();
    long long sum = 0;
    for (size_t i = 0; i < m; i++) sum += out[i];
    for (size_t i = 0; i < m && i < 10; i++) printf(i + 1 < m && i + 1 < 10 ? "%ld " : "%ld\n", (long)out[i]);
    printf("sum %lld\n", sum);
    free(a);
    free(out);
    return 0;
}
