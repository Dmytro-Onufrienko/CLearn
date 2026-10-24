#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

int16_t q15_mul(int16_t a, int16_t b);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) return 1;
        printf("%d\n", q15_mul((int16_t)a, (int16_t)b));
    }
    clearn_measure_end();
    return 0;
}
