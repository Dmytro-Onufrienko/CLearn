#include <stdlib.h>
#include <string.h>

#include "proto.h"

static uint8_t checksum(const uint8_t *bytes, size_t n) {
    uint8_t x = 0;
    for (size_t i = 0; i < n; i++) x ^= bytes[i];
    return x;
}

size_t frame_encode(const Frame *f, uint8_t *out, size_t cap) {
    size_t total = FRAME_OVERHEAD + (size_t)f->len;
    if (cap < total) return 0;
    out[0] = FRAME_SYNC;
    out[1] = f->type;
    out[2] = (uint8_t)(f->seq >> 8);
    out[3] = (uint8_t)f->seq;
    out[4] = (uint8_t)(f->len >> 8);
    out[5] = (uint8_t)f->len;
    memcpy(out + 6, f->payload, f->len);
    out[total - 1] = checksum(out, total - 1);
    return total;
}

Frame *frame_decode(const uint8_t *in, size_t n) {
    if (n < FRAME_OVERHEAD || in[0] != FRAME_SYNC) return NULL;
    uint16_t len = (uint16_t)(in[4] << 8 | in[5]);
    if (n != FRAME_OVERHEAD + (size_t)len) return NULL;
    if (checksum(in, n - 1) != in[n - 1]) return NULL;
    Frame *f = malloc(sizeof *f + len);
    if (!f) return NULL;
    f->type = in[1];
    f->seq = (uint16_t)(in[2] << 8 | in[3]);
    f->len = len;
    memcpy(f->payload, in + 6, len);
    return f;
}
