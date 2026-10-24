#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

#include "timelog.h"

int main(void) {
    size_t n;
    if (scanf("%zu", &n) != 1) return 1;
    uint32_t *t = malloc((n ? n : 1) * sizeof *t), *back = malloc((n ? n : 1) * sizeof *back);
    uint8_t *bytes = malloc(5 * n + 1);
    if (!t || !back || !bytes) return 1;
    for (size_t i = 0; i < n; i++) {
        unsigned long v;
        if (scanf("%lu", &v) != 1) return 1;
        t[i] = (uint32_t)v;
    }
    clearn_measure_begin();
    size_t len = encode_times(t, n, bytes);
    size_t count = decode_times(bytes, len, back);
    clearn_measure_end();
    printf("%zu bytes\n", len);
    for (size_t i = 0; i < len && i < 12; i++) printf(i + 1 < len && i + 1 < 12 ? "%02x " : "%02x\n", bytes[i]);
    puts(count == n && memcmp(t, back, n * sizeof *t) == 0 ? "roundtrip ok" : "roundtrip broken");
    free(t);
    free(back);
    free(bytes);
    return 0;
}
