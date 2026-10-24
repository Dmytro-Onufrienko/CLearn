#include <stdint.h>

int16_t median5(const int16_t w[5]) {
    int16_t s[5];
    for (int i = 0; i < 5; i++) s[i] = w[i];
    for (int i = 1; i < 5; i++)
        for (int j = i; j > 0 && s[j - 1] > s[j]; j--) {
            int16_t t = s[j];
            s[j] = s[j - 1];
            s[j - 1] = t;
        }
    return s[2];
}
