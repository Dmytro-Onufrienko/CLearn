#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

size_t drop_front(int16_t *buf, size_t len, size_t k);

int main(void) {
    size_t len, k;
    if (scanf("%zu %zu", &len, &k) != 2) return 1;
    int16_t *buf = malloc((len ? len : 1) * sizeof *buf);
    if (!buf) return 1;
    for (size_t i = 0; i < len; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 1;
        buf[i] = (int16_t)x;
    }
    clearn_measure_begin();
    size_t left = drop_front(buf, len, k);
    clearn_measure_end();
    long sum = 0;
    for (size_t i = 0; i < left && i < len; i++) sum += buf[i];
    printf("%zu %ld\n", left, sum);
    for (size_t i = 0; i < left && i < len && i < 10; i++) printf(i ? " %d" : "%d", buf[i]);
    printf("\n");
    free(buf);
    return 0;
}
