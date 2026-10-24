#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

bool has_pair(int32_t *a, size_t n, int64_t target);

int main(void) {
    size_t n;
    long long target;
    if (scanf("%zu %lld", &n, &target) != 2) return 1;
    int32_t *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (size_t i = 0; i < n; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        a[i] = (int32_t)v;
    }
    clearn_measure_begin();
    bool yes = has_pair(a, n, (int64_t)target);
    clearn_measure_end();
    puts(yes ? "yes" : "no");
    free(a);
    return 0;
}
