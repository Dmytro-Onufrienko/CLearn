#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    uint32_t key;
    uint8_t seen;   /* 0: empty slot */
} Slot;

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1) return 1;
    int bits = 1;
    while ((1u << bits) < 2u * (unsigned)n) bits++;
    size_t size = (size_t)1 << bits;
    Slot *t = calloc(size, sizeof *t);
    if (!t) return 1;
    int printed = 0;
    for (int k = 0; k < n; k++) {
        unsigned long x;
        if (scanf("%lu", &x) != 1) return 1;
        uint32_t key = (uint32_t)x;
        size_t i = (uint32_t)(key * 2654435761u) >> (32 - bits);
        while (t[i].seen && t[i].key != key) i = (i + 1) & (size - 1);
        t[i].key = key;
        if (t[i].seen < 2 && ++t[i].seen == 2) {
            printf("%lu\n", x);
            printed = 1;
        }
    }
    if (!printed) puts("none");
    free(t);
    return 0;
}
