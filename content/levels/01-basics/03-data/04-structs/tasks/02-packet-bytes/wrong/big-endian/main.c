#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        unsigned v;
        if (scanf("%x", &v) != 1) return 1;
        printf("%02x %02x %02x %02x\n", v >> 24, (v >> 16) & 0xff, (v >> 8) & 0xff, v & 0xff);
    }
    return 0;
}
