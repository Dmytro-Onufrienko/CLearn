#include <stdio.h>
#include <clearn.h>

#include <stdint.h>

unsigned get_field(uint32_t reg, int shift, int width);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        unsigned reg;
        int shift, width;
        if (scanf("%x %d %d", &reg, &shift, &width) != 3) return 1;
        printf("%u\n", get_field((uint32_t)reg, shift, width));
    }
    clearn_measure_end();
    return 0;
}
