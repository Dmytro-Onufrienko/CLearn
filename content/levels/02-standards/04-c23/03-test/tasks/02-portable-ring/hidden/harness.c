#include <stdio.h>
#include <clearn.h>

#define RING_CAP 8
#include "ring.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    Ring r;
    ring_init(&r);
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'P') {
            int v;
            if (scanf("%d", &v) != 1) return 1;
            bool ok = ring_push(&r, (int16_t)v);
            printf("%s\n", ok ? "ok" : "full");
        } else if (op == 'O') {
            int16_t v = 0;
            if (ring_pop(&r, &v)) printf("%d\n", v);
            else printf("%s\n", "empty");
        } else {
            printf("size %u\n", (unsigned)ring_size(&r));
        }
    }
    clearn_measure_end();
    return 0;
}
