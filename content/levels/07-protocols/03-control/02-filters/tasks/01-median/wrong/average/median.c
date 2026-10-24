#include <stdint.h>

int16_t median5(const int16_t w[5]) {
    int32_t s = 0;
    for (int i = 0; i < 5; i++) s += w[i];
    return (int16_t)(s / 5);
}
