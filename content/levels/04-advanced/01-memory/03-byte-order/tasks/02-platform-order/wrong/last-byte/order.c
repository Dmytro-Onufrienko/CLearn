#include <stdint.h>
#include <string.h>

const char *byte_order(void) {
    uint16_t one = 1;
    unsigned char bytes[2];
    memcpy(bytes, &one, 2);
    return bytes[1] ? "little" : "big";
}

uint32_t swap32(uint32_t v) {
    return v >> 24 | (v >> 8 & 0xff00u) | (v << 8 & 0xff0000u) | v << 24;
}
