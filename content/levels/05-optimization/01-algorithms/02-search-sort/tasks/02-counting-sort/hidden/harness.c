#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

void sort_bytes(uint8_t *a, size_t n);

int main(void) {
    size_t n;
    if (scanf("%zu", &n) != 1) return 1;
    uint8_t *a = malloc(n ? n : 1);
    if (!a) return 1;
    for (size_t i = 0; i < n; i++) {
        unsigned b;
        if (scanf("%x", &b) != 1) return 1;
        a[i] = (uint8_t)b;
    }
    clearn_measure_begin();
    sort_bytes(a, n);
    clearn_measure_end();
    uint32_t check = 0;
    for (size_t i = 0; i < n; i++) check = check * 31u + a[i];
    for (size_t i = 0; i < n && i < 16; i++) printf(i + 1 < n && i + 1 < 16 ? "%02x " : "%02x\n", a[i]);
    printf("check %08lx\n", (unsigned long)check);
    free(a);
    return 0;
}
