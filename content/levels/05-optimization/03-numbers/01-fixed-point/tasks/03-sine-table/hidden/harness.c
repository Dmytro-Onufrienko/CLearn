#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

#include "sine.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        unsigned a;
        if (scanf("%u", &a) != 1) return 1;
        printf("%d\n", sin_q15((uint16_t)a));
    }
    clearn_measure_end();
    return 0;
}
