#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

uint32_t mystery2(uint32_t x, uint32_t y);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        unsigned long x, y;
        if (scanf("%lu %lu", &x, &y) != 2) return 1;
        printf("%lu\n", (unsigned long)mystery2((uint32_t)x, (uint32_t)y));
    }
    clearn_measure_end();
    return 0;
}
