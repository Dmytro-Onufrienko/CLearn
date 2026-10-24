#include <string.h>

#include "stream.h"

static float be_float(const uint8_t *p) {
    uint32_t u = (uint32_t)p[0] << 24 | (uint32_t)p[1] << 16 | (uint32_t)p[2] << 8 | p[3];
    float f;
    memcpy(&f, &u, sizeof f);
    return f;
}

static int good_frame(const uint8_t *f, size_t avail, size_t *size) {
    if (avail < 3) return 0;
    size_t count = f[2];
    if (count < 1 || count > 16) return 0;
    *size = 5 + 6 * count;
    if (*size > avail) return 0;
    uint16_t sum = 0;
    for (size_t i = 0; i < *size - 2; i++) sum = (uint16_t)(sum + f[i]);
    return sum == (uint16_t)(f[*size - 2] | f[*size - 1] << 8);
}

void scan_stream(const uint8_t *s, size_t n, StreamStats *st) {
    memset(st, 0, sizeof *st);
    size_t pos = 0;
    while (n >= 2 && pos < n - 1) {
        if (s[pos] != 0x55 || s[pos + 1] != 0xAA) {
            pos++;
            continue;
        }
        size_t size;
        if (!good_frame(s + pos, n - pos, &size)) {
            st->bad++;
            pos++;
            continue;
        }
        for (size_t i = 0; i < s[pos + 2]; i++) {
            float v = be_float(s + pos + 3 + 6 * i + 2);
            if (st->readings == 0 || v > st->max) st->max = v;
            st->sum += v;
            st->readings++;
        }
        st->frames++;
        pos += size;
    }
}
