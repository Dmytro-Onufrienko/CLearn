#include <stdint.h>

void float_bits(float f, unsigned *sign, unsigned *exponent, uint32_t *mantissa) {
    uint32_t u = (uint32_t)(int32_t)f;
    *sign = u >> 31;
    *exponent = (u >> 23) & 0xffu;
    *mantissa = u & 0x7fffffu;
}
