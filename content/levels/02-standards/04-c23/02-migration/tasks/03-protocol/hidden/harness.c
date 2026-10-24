#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "proto.h"

int main(void) {
    unsigned type, seq;
    int n, corrupt;
    long cap;
    if (scanf("%u %u %d %ld %d", &type, &seq, &n, &cap, &corrupt) != 5) return 1;
    Frame *f = malloc(sizeof *f + (n > 0 ? n : 1));
    uint8_t *wire = malloc(cap > 0 ? (size_t)cap : 1);
    if (!f || !wire) return 1;
    f->type = (uint8_t)type;
    f->seq = (uint16_t)seq;
    f->len = (uint16_t)n;
    for (int i = 0; i < n; i++) {
        unsigned b;
        if (scanf("%u", &b) != 1) return 1;
        f->payload[i] = (uint8_t)b;
    }
    clearn_measure_begin();
    size_t size = frame_encode(f, wire, (size_t)cap);
    Frame *back = size ? frame_decode(wire, size) : NULL;
    clearn_measure_end();
    if (!size) {
        puts("too small");
    } else {
        printf("wire");
        for (int i = 0; i < 6; i++) printf(" %02x", wire[i]);
        printf(" checksum %02x total %zu\n", wire[size - 1], size);
        if (!back) {
            puts("decoded: rejected");
        } else {
            unsigned long sum = 0;
            for (unsigned i = 0; i < back->len; i++) sum += back->payload[i];
            printf("decoded type=%u seq=%u len=%u sum=%lu\n", back->type, back->seq, back->len, sum);
        }
        if (corrupt >= 0 && (size_t)corrupt < size) {
            wire[corrupt] ^= 1;
            Frame *bad = frame_decode(wire, size);
            puts(bad ? "corrupt: accepted" : "corrupt: rejected");
            free(bad);
        }
    }
    free(back);
    free(f);
    free(wire);
    return 0;
}
