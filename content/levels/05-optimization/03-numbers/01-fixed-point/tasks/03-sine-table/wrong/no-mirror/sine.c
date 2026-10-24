#include "sine.h"

int16_t sin_q15(uint16_t angle) {
    unsigned q = angle >> 14, p = angle & 0x3FFFu;
    unsigned i = p >> 8, f = p & 0xFFu;
    int32_t v = SIN_TABLE[i] + (((int32_t)(SIN_TABLE[i + 1] - SIN_TABLE[i]) * (int32_t)f) >> 8);
    return (int16_t)(q >= 2 ? -v : v);
}
