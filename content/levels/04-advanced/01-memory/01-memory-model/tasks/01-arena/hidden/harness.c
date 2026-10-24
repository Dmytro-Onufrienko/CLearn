#include <stdio.h>
#include <clearn.h>

#include "arena.h"

static _Alignas(16) unsigned char buffer[64];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    Arena a;
    arena_init(&a, buffer, sizeof buffer);
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'A') {
            unsigned long size, align;
            if (scanf("%lu %lu", &size, &align) != 2) return 1;
            unsigned char *p = arena_alloc(&a, size, align);
            if (p) printf("%ld\n", (long)(p - buffer));
            else puts("null");
        } else if (op == 'U') {
            printf("used %zu\n", a.used);
        } else {
            arena_reset(&a);
            puts("reset");
        }
    }
    clearn_measure_end();
    return 0;
}
