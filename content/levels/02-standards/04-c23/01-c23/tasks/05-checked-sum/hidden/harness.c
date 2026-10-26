#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

bool sum_checked(const int32_t *v, size_t n, int32_t *out);

int main(void) {
    long n;
    if (scanf("%ld", &n) != 1 || n < 0) return 1;
    int32_t *v = n ? malloc((size_t)n * sizeof *v) : nullptr;
    if (n && !v) return 1;
    for (long i = 0; i < n; i++) {
        long x;
        if (scanf("%ld", &x) != 1) return 1;
        v[i] = (int32_t)x;
    }
    int32_t sum = 12345;
    clearn_measure_begin();
    bool ok = sum_checked(v, (size_t)n, &sum);
    clearn_measure_end();
    if (ok) printf("sum %ld\n", (long)sum);
    else printf("overflow, sum %ld\n", (long)sum);
    printf("null %d\n", (int)sum_checked(v, (size_t)n, nullptr));
    free(v);
    return 0;
}
