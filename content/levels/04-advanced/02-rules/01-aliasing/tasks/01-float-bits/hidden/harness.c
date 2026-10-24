#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

void float_bits(float f, unsigned *sign, unsigned *exponent, uint32_t *mantissa);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        float f;
        if (scanf("%f", &f) != 1) return 1;
        unsigned sign, exponent;
        uint32_t mantissa;
        float_bits(f, &sign, &exponent, &mantissa);
        printf("%u %u %06lx\n", sign, exponent, (unsigned long)mantissa);
    }
    clearn_measure_end();
    return 0;
}
