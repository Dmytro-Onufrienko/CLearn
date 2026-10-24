#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

#include "compat.h"

STATIC_CHECK(sizeof(uint16_t) == 2, "uint16_t must be 2 bytes");
STATIC_CHECK(sizeof(uint32_t) == 4, "uint32_t must be 4 bytes");

static bool valid(int v) {
    return v >= 0 && v <= 100;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < n; i++) {
        int v;
        if (scanf("%d", &v) != 1) return 1;
        bool ok = valid(v);
        puts(ok ? "ok" : "bad");
    }
    clearn_measure_end();
    return 0;
}
