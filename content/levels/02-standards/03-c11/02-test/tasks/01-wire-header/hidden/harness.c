#include <stddef.h>
#include <stdio.h>
#include <clearn.h>

#include "header.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    printf("size %zu flags@%zu seq@%zu timestamp@%zu\n", sizeof(Header), offsetof(Header, flags), offsetof(Header, seq), offsetof(Header, timestamp));
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        uint8_t b[8];
        for (int k = 0; k < 8; k++) {
            unsigned x;
            if (scanf("%x", &x) != 1) return 1;
            b[k] = (uint8_t)x;
        }
        Header h = { 0 };
        if (!header_parse(b, &h)) {
            printf("%s\n", "rejected");
            continue;
        }
        printf("v=%u ack=%u urgent=%u encrypted=%u flags=%02x seq=%u timestamp=%lu\n", (unsigned)h.version, (unsigned)h.ack, (unsigned)h.urgent,
               (unsigned)h.encrypted, (unsigned)h.flags, (unsigned)h.seq, (unsigned long)h.timestamp);
    }
    clearn_measure_end();
    return 0;
}
