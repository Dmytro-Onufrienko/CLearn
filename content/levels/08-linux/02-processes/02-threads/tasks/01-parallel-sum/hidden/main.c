#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

long long parallel_sum(const int32_t *a, size_t n, int threads);

int main(void) {
    size_t n;
    int threads;
    if (scanf("%zu %d", &n, &threads) != 2) return 1;
    int32_t *a = malloc((n ? n : 1) * sizeof *a);
    if (!a) return 1;
    long long expected = 0;
    for (size_t i = 0; i < n; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        a[i] = (int32_t)v;
        expected += v;
    }
    long long got = parallel_sum(a, n, threads);
    printf("%lld %s\n", got, got == expected ? "matches" : "differs from the sequential sum");
    free(a);
    return 0;
}
