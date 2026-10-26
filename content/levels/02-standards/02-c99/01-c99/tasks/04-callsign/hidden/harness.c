#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>
#include <clearn.h>

int make_callsign(char *buf, size_t cap, const char *unit, uint16_t id);

enum { GUARD = 16 };

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        unsigned cap, id;
        char unit[32];
        if (scanf("%u %31s %u", &cap, unit, &id) != 3) return 1;
        char *buf = malloc(cap + GUARD);
        if (!buf) return 1;
        memset(buf, '#', cap + GUARD);
        int r = make_callsign(buf, cap, unit, (uint16_t)id);
        bool damaged = false;
        for (size_t k = cap; k < cap + GUARD; k++)
            if (buf[k] != '#') damaged = true;
        if (damaged) puts("overflow");
        else if (cap == 0) printf("%d\n", r);
        else if (memchr(buf, '\0', cap) == NULL) puts("no terminator");
        else printf("%d %s\n", r, buf);
        free(buf);
    }
    clearn_measure_end();
    return 0;
}
