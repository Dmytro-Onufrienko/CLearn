#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

#include "tlm.h"

enum { GUARD = 16 };

int main(void) {
    unsigned long long time_us;
    int temp, n;
    unsigned cap;
    if (scanf("%u %llu %d %d", &cap, &time_us, &temp, &n) != 4 || n < 0 || n > 65535) return 1;
    Tlm *t = malloc(sizeof *t + (size_t)(n ? n : 1) * sizeof t->values[0]);
    char *buf = malloc(cap + GUARD);
    if (!t || !buf) return 1;
    t->time_us = time_us;
    t->temp = (int8_t)temp;
    t->count = (uint16_t)n;
    for (int i = 0; i < n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 1;
        t->values[i] = (int16_t)x;
    }
    memset(buf, '#', cap + GUARD);
    clearn_measure_begin();
    int r = tlm_format(buf, cap, t);
    clearn_measure_end();
    int damaged = 0;
    for (size_t k = cap; k < cap + GUARD; k++)
        if (buf[k] != '#') damaged = 1;
    if (damaged) puts("overflow");
    else if (cap == 0) printf("%d\n", r);
    else if (memchr(buf, '\0', cap) == NULL) puts("no terminator");
    else printf("%d %s\n", r, buf);
    free(buf);
    free(t);
    return 0;
}
