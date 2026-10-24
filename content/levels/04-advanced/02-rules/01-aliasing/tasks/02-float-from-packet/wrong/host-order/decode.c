#include <stdint.h>
#include <string.h>

float float_from_be(const uint8_t bytes[4]) {
    float f;
    memcpy(&f, bytes, sizeof f);
    return f;
}
