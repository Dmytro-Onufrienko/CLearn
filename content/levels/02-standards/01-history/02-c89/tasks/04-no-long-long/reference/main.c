#include <stdio.h>

#define BASE 1000000000UL

int main(void) {
    unsigned long hi = 0, lo = 0, v;
    long n, i;
    if (scanf("%ld", &n) != 1) return 1;
    for (i = 0; i < n; i++) {
        if (scanf("%lu", &v) != 1) return 1;
        hi += v / BASE;
        lo += v % BASE;
        if (lo >= BASE) {
            lo -= BASE;
            hi++;
        }
    }
    if (hi > 0) printf("%lu%09lu\n", hi, lo);
    else printf("%lu\n", lo);
    return 0;
}
