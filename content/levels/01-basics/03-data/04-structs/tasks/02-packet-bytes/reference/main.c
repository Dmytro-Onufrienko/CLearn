#include <stdint.h>
#include <stdio.h>

union packet {
    uint32_t value;
    uint8_t bytes[4];
};

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        unsigned v;
        if (scanf("%x", &v) != 1) return 1;
        union packet p;
        p.value = v;
        printf("%02x %02x %02x %02x\n", p.bytes[0], p.bytes[1], p.bytes[2], p.bytes[3]);
    }
    return 0;
}
