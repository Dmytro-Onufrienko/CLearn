#include <stdint.h>
#include <stdio.h>

#include "calib.h"

int main(void) {
    unsigned n = (unsigned)(__calib_end - __calib_start);
    int ids = 0, offsets = 0;
    for (const CalibEntry *e = __calib_start; e < __calib_end; e++) {
        ids += e->id;
        offsets += e->offset;
    }
    printf("%u entries in %s, ids %d, offsets %d\n", n, ((uintptr_t)__calib_start >> 24) == 0x08 ? "flash" : "RAM", ids, offsets);
    return 0;
}
