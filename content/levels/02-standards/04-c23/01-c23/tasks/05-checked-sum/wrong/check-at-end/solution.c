#include <stddef.h>
#include <stdint.h>

bool sum_checked(const int32_t *v, size_t n, int32_t *out) {
    if (out == nullptr || (v == nullptr && n > 0)) return false;
    int64_t acc = 0;
    for (size_t i = 0; i < n; i++) acc += v[i];
    if (acc > INT32_MAX || acc < INT32_MIN) return false;
    *out = (int32_t)acc;
    return true;
}
