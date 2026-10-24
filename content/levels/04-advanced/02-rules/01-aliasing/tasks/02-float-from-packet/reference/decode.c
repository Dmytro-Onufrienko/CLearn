#include <stdint.h>
#include <string.h>

float float_from_be(const uint8_t bytes[4]) {
    uint32_t u = (uint32_t)bytes[0] << 24 | (uint32_t)bytes[1] << 16 | (uint32_t)bytes[2] << 8 | bytes[3];
    float f;
    memcpy(&f, &u, sizeof f);
    return f;
}
