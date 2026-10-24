#include <string.h>

#include "frame.h"

static uint16_t be16(const uint8_t *p) {
    return (uint16_t)(p[0] << 8 | p[1]);
}

static int32_t le32s(const uint8_t *p) {
    uint32_t u = (uint32_t)p[0] | (uint32_t)p[1] << 8 | (uint32_t)p[2] << 16 | (uint32_t)p[3] << 24;
    int32_t v;
    memcpy(&v, &u, sizeof v);
    return v;
}

int parse_frame(const uint8_t *buf, size_t n, void (*record)(uint16_t id, int32_t value)) {
    if (n < 2 || buf[0] != 'C' || buf[1] != 'L') return -1;
    if (n < 4) return -2;
    size_t count = be16(buf + 2);
    if (n - 4 != count * 6) return -2;
    for (size_t i = 0; i < count; i++) {
        const uint8_t *r = buf + 4 + 6 * i;
        record(be16(r), le32s(r + 2));
    }
    return (int)count;
}
