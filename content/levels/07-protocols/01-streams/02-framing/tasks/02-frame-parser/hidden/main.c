#include <stdint.h>
#include <stdio.h>

#include "proto.h"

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
    Parser p;
    parser_init(&p);
    for (int i = 0; i < n; i++) {
        if (parser_feed(&p, bytes[i])) {
            printf("frame:");
            for (int k = 0; k < p.len; k++) printf(" %02x", p.data[k]);
            printf("\n");
        }
    }
    printf("errors %lu\n", (unsigned long)p.errors);
    return 0;
}
