#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

float float_from_be(const uint8_t bytes[4]);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        uint8_t b[4];
        for (int j = 0; j < 4; j++) {
            unsigned x;
            if (scanf("%x", &x) != 1) return 1;
            b[j] = (uint8_t)x;
        }
        printf("%.4f\n", (double)float_from_be(b));
    }
    clearn_measure_end();
    return 0;
}
