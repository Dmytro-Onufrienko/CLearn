#include <stddef.h>
#include <stdint.h>

static void copy(int16_t *restrict dst, const int16_t *restrict src, size_t n) {
    while (n--) dst[n] = src[n];
}

size_t drop_front(int16_t *buf, size_t len, size_t k) {
    if (k >= len) return 0;
    copy(buf, buf + k, len - k);
    return len - k;
}
