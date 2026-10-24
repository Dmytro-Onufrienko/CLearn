#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

uint16_t be16(const uint8_t *p);
uint32_t be32(const uint8_t *p);

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    uint8_t *buf = malloc(n > 0 ? n : 1);
    if (!buf) return 1;
    for (int i = 0; i < n; i++) {
        unsigned b;
        if (scanf("%x", &b) != 1) return 1;
        buf[i] = (uint8_t)b;
    }
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int bits, at;
        if (scanf("%d %d", &bits, &at) != 2) return 1;
        if (bits == 16) printf("%04x\n", (unsigned)be16(buf + at));
        else printf("%08lx\n", (unsigned long)be32(buf + at));
    }
    clearn_measure_end();
    free(buf);
    return 0;
}
