#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

bool sum_checked(const int32_t *a, size_t n, int32_t *out) {
    int64_t s = 0;
    for (size_t i = 0; i < n; i++) s += a[i];
    if (s > INT32_MAX || s < INT32_MIN) return false;
    *out = (int32_t)s;
    return true;
}
