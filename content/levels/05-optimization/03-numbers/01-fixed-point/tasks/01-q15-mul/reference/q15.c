#include <stdint.h>

int16_t q15_mul(int16_t a, int16_t b) {
    int32_t p = ((int32_t)a * b + (1 << 14)) >> 15;
    if (p > INT16_MAX) p = INT16_MAX;
    if (p < INT16_MIN) p = INT16_MIN;
    return (int16_t)p;
}
