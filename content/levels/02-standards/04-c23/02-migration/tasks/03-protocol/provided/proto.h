#ifndef PROTO_H
#define PROTO_H

#include <stddef.h>
#include <stdint.h>

#define FRAME_SYNC 0xA5
#define FRAME_OVERHEAD 7   /* sync, type, seq (2), len (2), checksum */

typedef struct {
    uint8_t type;
    uint16_t seq;
    uint16_t len;
    uint8_t payload[];
} Frame;

/* Writes the frame into out; returns its size, or 0 (nothing written) when cap is too small. */
size_t frame_encode(const Frame *f, uint8_t *out, size_t cap);

/* Checks sync, length and checksum; returns a new frame in one block (free it), or NULL. */
Frame *frame_decode(const uint8_t *in, size_t n);

#endif
