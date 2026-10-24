#include <stdint.h>

uint32_t mystery2(uint32_t x, uint32_t y) {
    if ((int32_t)x > (int32_t)y) return (x - y) >> 1;
    return (y << 3) | (x & 7);
}
