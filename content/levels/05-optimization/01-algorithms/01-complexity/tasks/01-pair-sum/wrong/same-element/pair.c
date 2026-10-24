#include <stdbool.h>
#include <stdint.h>
#include <stdlib.h>

static int cmp(const void *pa, const void *pb) {
    int32_t a = *(const int32_t *)pa, b = *(const int32_t *)pb;
    return (a > b) - (a < b);
}

bool has_pair(int32_t *a, size_t n, int64_t target) {
    if (n == 0) return false;
    qsort(a, n, sizeof *a, cmp);
    size_t i = 0, j = n - 1;
    while (i <= j) {
        int64_t s = (int64_t)a[i] + a[j];
        if (s == target) return true;
        if (s < target) i++;
        else if (j == 0) break;
        else j--;
    }
    return false;
}
