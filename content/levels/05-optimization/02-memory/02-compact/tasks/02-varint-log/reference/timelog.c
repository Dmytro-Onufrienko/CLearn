#include "timelog.h"

size_t encode_times(const uint32_t *t, size_t n, uint8_t *out) {
    size_t len = 0;
    uint32_t prev = 0;
    for (size_t i = 0; i < n; i++) {
        uint32_t v = t[i] - prev;
        prev = t[i];
        while (v >= 0x80) {
            out[len++] = (uint8_t)(v | 0x80);
            v >>= 7;
        }
        out[len++] = (uint8_t)v;
    }
    return len;
}

size_t decode_times(const uint8_t *in, size_t len, uint32_t *t) {
    size_t count = 0, pos = 0;
    uint32_t prev = 0;
    while (pos < len) {
        uint32_t v = 0;
        unsigned shift = 0;
        uint8_t byte;
        do {
            byte = in[pos++];
            v |= (uint32_t)(byte & 0x7f) << shift;
            shift += 7;
        } while ((byte & 0x80) && pos < len);
        prev += v;
        t[count++] = prev;
    }
    return count;
}
