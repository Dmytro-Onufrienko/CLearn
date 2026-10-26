#ifndef HEADER_H
#define HEADER_H

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

typedef struct {
    uint8_t version;
    union {
        uint8_t flags;
        struct {
            uint8_t ack : 1;
            uint8_t urgent : 1;
            uint8_t encrypted : 1;
            uint8_t : 5;
        };
    };
    uint16_t seq;
    uint32_t timestamp;
} Header;

_Static_assert(sizeof(Header) == 8, "Header must be 8 bytes");
_Static_assert(offsetof(Header, seq) == 2, "seq offset");
_Static_assert(offsetof(Header, timestamp) == 4, "timestamp offset");

static inline bool header_parse(const uint8_t b[8], Header *out) {
    if (b[0] != 2 || (b[1] & 0xF8u) != 0) return false;
    out->version = b[0];
    out->flags = b[1];
    out->seq = (uint16_t)(b[2] << 8 | b[3]);
    out->timestamp = (uint32_t)b[4] << 24 | (uint32_t)b[5] << 16 | (uint32_t)b[6] << 8 | b[7];
    return true;
}

#endif
