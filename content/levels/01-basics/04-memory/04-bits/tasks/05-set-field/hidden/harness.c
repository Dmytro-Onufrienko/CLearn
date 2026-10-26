#include <stdio.h>
#include <clearn.h>

#include <stdint.h>

uint32_t set_field(uint32_t reg, int shift, int width, uint32_t value);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        unsigned reg, value;
        int shift, width;
        if (scanf("%x %d %d %u", &reg, &shift, &width, &value) != 4) return 1;
        printf("%08x\n", (unsigned)set_field((uint32_t)reg, shift, width, (uint32_t)value));
    }
    clearn_measure_end();
    return 0;
}
