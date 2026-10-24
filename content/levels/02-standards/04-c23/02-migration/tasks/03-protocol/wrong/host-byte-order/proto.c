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
    memcpy(out + 2, &f->seq, 2);
    memcpy(out + 4, &f->len, 2);
    memcpy(out + 6, f->payload, f->len);
    out[total - 1] = checksum(out, total - 1);
    return total;
}

Frame *frame_decode(const uint8_t *in, size_t n) {
    if (n < FRAME_OVERHEAD || in[0] != FRAME_SYNC) return NULL;
    uint16_t len, seq;
    memcpy(&len, in + 4, 2);
    memcpy(&seq, in + 2, 2);
    if (n != FRAME_OVERHEAD + (size_t)len) return NULL;
    if (checksum(in, n - 1) != in[n - 1]) return NULL;
    Frame *f = malloc(sizeof *f + len);
    if (!f) return NULL;
    f->type = in[1];
    f->seq = seq;
    f->len = len;
    memcpy(f->payload, in + 6, len);
    return f;
}
