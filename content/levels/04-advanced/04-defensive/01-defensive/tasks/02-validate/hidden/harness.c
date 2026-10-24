#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "packet.h"

static const char *const NAMES[] = { "OK", "TOO_SHORT", "BAD_SYNC", "BAD_TYPE", "BAD_LENGTH", "BAD_CRC" };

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
    int rc = validate(buf, (size_t)n);
    clearn_measure_end();
    puts(rc >= 0 && rc < 6 ? NAMES[rc] : "?");
    free(buf);
    return 0;
}
