#include <stdint.h>

uint32_t mystery2(uint32_t x, uint32_t y) {
    if (x > y) return (x - y) >> 1;
    return (y << 3) | (x & 7);
}
