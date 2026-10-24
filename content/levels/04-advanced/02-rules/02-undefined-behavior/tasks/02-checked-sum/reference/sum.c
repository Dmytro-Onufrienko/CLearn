#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

bool sum_checked(const int32_t *a, size_t n, int32_t *out) {
    int32_t s = 0;
    for (size_t i = 0; i < n; i++) {
        int32_t x = a[i];
        if ((x > 0 && s > INT32_MAX - x) || (x < 0 && s < INT32_MIN - x)) return false;
        s += x;
    }
    *out = s;
    return true;
}
