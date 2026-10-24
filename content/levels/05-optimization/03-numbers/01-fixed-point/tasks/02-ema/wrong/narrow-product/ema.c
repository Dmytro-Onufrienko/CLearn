#include <stddef.h>
#include <stdint.h>

int32_t ema_q16(const int32_t *x, size_t n, int32_t alpha) {
    int32_t y = x[0] * 65536;
    for (size_t i = 1; i < n; i++) y += (int32_t)((int32_t)((uint32_t)(x[i] * 65536 - y) * (uint32_t)alpha) >> 16);
    return y;
}
