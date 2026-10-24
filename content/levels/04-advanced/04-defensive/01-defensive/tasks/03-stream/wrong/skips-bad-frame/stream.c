#include <string.h>

#include "stream.h"

static float be_float(const uint8_t *p) {
    uint32_t u = (uint32_t)p[0] << 24 | (uint32_t)p[1] << 16 | (uint32_t)p[2] << 8 | p[3];
    float f;
    memcpy(&f, &u, sizeof f);
    return f;
}

void scan_stream(const uint8_t *s, size_t n, StreamStats *st) {
    memset(st, 0, sizeof *st);
    size_t pos = 0;
    while (n >= 2 && pos < n - 1) {
        if (s[pos] != 0x55 || s[pos + 1] != 0xAA) {
            pos++;
            continue;
        }
        if (n - pos < 3) {
            st->bad++;
            pos++;
            continue;
        }
        size_t count = s[pos + 2], size = 5 + 6 * count;
        if (count < 1 || count > 16 || size > n - pos) {
            st->bad++;
            pos++;
            continue;
        }
        uint16_t sum = 0;
        for (size_t i = 0; i < size - 2; i++) sum = (uint16_t)(sum + s[pos + i]);
        if (sum != (uint16_t)(s[pos + size - 2] | s[pos + size - 1] << 8)) {
            st->bad++;
            pos += size;
            continue;
        }
        for (size_t i = 0; i < count; i++) {
            float v = be_float(s + pos + 3 + 6 * i + 2);
            if (st->readings == 0 || v > st->max) st->max = v;
            st->sum += v;
            st->readings++;
        }
        st->frames++;
        pos += size;
    }
}
