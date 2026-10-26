#include <stdio.h>
#include <stdint.h>

typedef union {
    uint32_t value;
    uint8_t bytes[4];
} Word32;

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        Word32 w;
        for (int k = 0; k < 4; k++) {
            unsigned b;
            if (scanf("%x", &b) != 1) return 1;
            w.bytes[k] = (uint8_t)b;
        }
        printf("%08x\n", (unsigned)w.value);
    }
    return 0;
}
