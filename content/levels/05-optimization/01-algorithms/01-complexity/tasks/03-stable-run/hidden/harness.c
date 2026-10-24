#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

size_t longest_stable(const int32_t *a, size_t n, int32_t d);

int main(void) {
    size_t n;
    long d;
    if (scanf("%zu %ld", &n, &d) != 2) return 1;
    int32_t *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (size_t i = 0; i < n; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        a[i] = (int32_t)v;
    }
    clearn_measure_begin();
    size_t len = longest_stable(a, n, (int32_t)d);
    clearn_measure_end();
    printf("%zu\n", len);
    free(a);
    return 0;
}
