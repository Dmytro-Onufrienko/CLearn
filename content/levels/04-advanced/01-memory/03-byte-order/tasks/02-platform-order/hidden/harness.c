#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

const char *byte_order(void);
uint32_t swap32(uint32_t v);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    puts(byte_order());
    for (int i = 0; i < q; i++) {
        unsigned long v;
        if (scanf("%lx", &v) != 1) return 1;
        printf("%08lx\n", (unsigned long)swap32((uint32_t)v));
    }
    clearn_measure_end();
    return 0;
}
