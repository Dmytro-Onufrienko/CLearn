#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

bool sum_checked(const int32_t *a, size_t n, int32_t *out);

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int32_t *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        a[i] = (int32_t)v;
    }
    int32_t sum = -1;
    clearn_measure_begin();
    bool ok = sum_checked(a, (size_t)n, &sum);
    clearn_measure_end();
    if (ok) printf("%ld\n", (long)sum);
    else printf("overflow (out %ld)\n", (long)sum);
    free(a);
    return 0;
}
