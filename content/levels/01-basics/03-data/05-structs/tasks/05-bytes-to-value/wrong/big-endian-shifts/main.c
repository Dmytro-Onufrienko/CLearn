#include <stdio.h>
#include <stdint.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        uint32_t v = 0;
        for (int k = 0; k < 4; k++) {
            unsigned b;
            if (scanf("%x", &b) != 1) return 1;
            v = (v << 8) | b;
        }
        printf("%08x\n", (unsigned)v);
    }
    return 0;
}
