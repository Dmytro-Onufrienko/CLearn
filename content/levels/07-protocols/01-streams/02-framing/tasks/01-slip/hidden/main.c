#include <stdint.h>
#include <stdio.h>

#include "slip.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    static uint8_t bytes[512];
    if (n > (int)sizeof bytes) return 1;
    for (int i = 0; i < n; i++) {
        unsigned v;
        if (scanf("%x", &v) != 1) return 1;
        bytes[i] = (uint8_t)v;
    }
    SlipDecoder d;
    slip_init(&d);
    for (int i = 0; i < n; i++) {
        int r = slip_feed(&d, bytes[i]);
        if (r < 0) puts("dropped");
        if (r > 0) {
            printf("frame:");
            for (int k = 0; k < r; k++) printf(" %02x", d.buf[k]);
            printf("\n");
        }
    }
    return 0;
}
