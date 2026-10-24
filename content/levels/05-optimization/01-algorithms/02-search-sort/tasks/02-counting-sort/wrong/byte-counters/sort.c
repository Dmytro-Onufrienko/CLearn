#include <stdint.h>
#include <stddef.h>

void sort_bytes(uint8_t *a, size_t n) {
    uint8_t count[256] = { 0 };
    for (size_t i = 0; i < n; i++) count[a[i]]++;
    size_t k = 0;
    for (unsigned v = 0; v < 256; v++)
        for (uint8_t c = count[v]; c > 0; c--) a[k++] = (uint8_t)v;
}
