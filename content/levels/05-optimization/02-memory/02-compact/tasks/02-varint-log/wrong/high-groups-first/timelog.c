#include "timelog.h"

static size_t put(uint8_t *out, uint32_t v) {
    uint8_t groups[5];
    size_t k = 0;
    do {
        groups[k++] = (uint8_t)(v & 0x7f);
        v >>= 7;
    } while (v);
    for (size_t i = 0; i < k; i++) out[i] = (uint8_t)(groups[k - 1 - i] | (i + 1 < k ? 0x80 : 0));
    return k;
}

size_t encode_times(const uint32_t *t, size_t n, uint8_t *out) {
    size_t len = 0;
    uint32_t prev = 0;
    for (size_t i = 0; i < n; i++) {
        len += put(out + len, t[i] - prev);
        prev = t[i];
    }
    return len;
}

size_t decode_times(const uint8_t *in, size_t len, uint32_t *t) {
    size_t count = 0, pos = 0;
    uint32_t prev = 0;
    while (pos < len) {
        uint32_t v = 0;
        uint8_t byte;
        do {
            byte = in[pos++];
            v = v << 7 | (byte & 0x7f);
        } while ((byte & 0x80) && pos < len);
        prev += v;
        t[count++] = prev;
    }
    return count;
}
