#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

int format_version(char *buf, size_t cap, unsigned major, unsigned minor, unsigned patch);

#define GUARD 16

int main(void) {
    int q, i;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (i = 0; i < q; i++) {
        unsigned cap, major, minor, patch;
        char *buf;
        int r;
        size_t k;
        int damaged = 0;
        if (scanf("%u %u %u %u", &cap, &major, &minor, &patch) != 4) return 1;
        buf = malloc(cap + GUARD);
        if (!buf) return 1;
        memset(buf, '#', cap + GUARD);
        r = format_version(buf, cap, major, minor, patch);
        for (k = cap; k < cap + GUARD; k++)
            if (buf[k] != '#') damaged = 1;
        if (damaged) puts("overflow");
        else if (r < 0) {
            for (k = 0; k < cap; k++)
                if (buf[k] != '#') damaged = 1;
            puts(damaged ? "-1 buffer changed" : "-1");
        } else if ((size_t)r + 1 > cap || buf[r] != '\0' || strlen(buf) != (size_t)r) puts("bad length");
        else printf("%d %s\n", r, buf);
        free(buf);
    }
    clearn_measure_end();
    return 0;
}
