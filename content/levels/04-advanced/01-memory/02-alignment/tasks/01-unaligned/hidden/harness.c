#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

uint32_t load_le32(const uint8_t *p);
void store_le32(uint8_t *p, uint32_t v);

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
        char op;
        int at;
        if (scanf(" %c %d", &op, &at) != 2) return 1;
        if (op == 'L') {
            printf("%08lx\n", (unsigned long)load_le32(buf + at));
        } else {
            unsigned long v;
            if (scanf("%lx", &v) != 1) return 1;
            store_le32(buf + at, (uint32_t)v);
            for (int j = 0; j < n; j++) printf(j + 1 < n ? "%02x " : "%02x\n", buf[j]);
        }
    }
    clearn_measure_end();
    free(buf);
    return 0;
}
