#ifndef HEADER_H
#define HEADER_H

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

typedef struct {
    uint8_t version;
    uint8_t flags;
    uint16_t seq;
    uint32_t timestamp;
} Header;

static inline bool header_parse(const uint8_t b[8], Header *out) {
    (void)b;
    (void)out;
    return false;
}

#endif
