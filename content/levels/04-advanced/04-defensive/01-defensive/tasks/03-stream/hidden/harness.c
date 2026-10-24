#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "stream.h"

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
    StreamStats st;
    clearn_measure_begin();
    scan_stream(buf, (size_t)n, &st);
    clearn_measure_end();
    printf("frames %zu bad %zu readings %zu sum %.3f ", st.frames, st.bad, st.readings, st.sum);
    if (st.readings) printf("max %.3f\n", (double)st.max);
    else puts("max none");
    free(buf);
    return 0;
}
