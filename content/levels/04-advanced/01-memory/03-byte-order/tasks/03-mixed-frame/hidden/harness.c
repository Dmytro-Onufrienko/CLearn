#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "frame.h"

static uint16_t ids[8];
static int32_t values[8];
static long long total;
static size_t seen;

static void on_record(uint16_t id, int32_t value) {
    if (seen < 8) {
        ids[seen] = id;
        values[seen] = value;
    }
    seen++;
    total += value;
}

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
    clearn_measure_begin();
    int count = parse_frame(buf, (size_t)n, on_record);
    clearn_measure_end();
    printf("%d\n", count);
    if (count >= 0) {
        for (size_t i = 0; i < seen && i < 8; i++) printf("%u %ld\n", (unsigned)ids[i], (long)values[i]);
        printf("sum %lld\n", total);
    }
    free(buf);
    return 0;
}
