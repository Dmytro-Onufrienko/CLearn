#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

uint16_t next_seq(void);

int main(void) {
    long q, k;
    if (scanf("%ld %ld", &q, &k) != 2) return 1;
    clearn_measure_begin();
    for (long i = 0; i < q; i++) {
        uint16_t s = next_seq();
        if (i >= q - k) printf(i + 1 < q ? "%u " : "%u\n", (unsigned)s);
    }
    clearn_measure_end();
    return 0;
}
