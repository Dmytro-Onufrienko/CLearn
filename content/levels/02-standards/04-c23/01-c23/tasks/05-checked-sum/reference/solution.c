#include <stdckdint.h>
#include <stddef.h>
#include <stdint.h>

bool sum_checked(const int32_t *v, size_t n, int32_t *out) {
    if (out == nullptr || (v == nullptr && n > 0)) return false;
    int32_t acc = 0;
    for (size_t i = 0; i < n; i++)
        if (ckd_add(&acc, acc, v[i])) return false;
    *out = acc;
    return true;
}
