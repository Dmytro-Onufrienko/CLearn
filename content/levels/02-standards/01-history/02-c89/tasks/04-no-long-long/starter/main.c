#include <stdio.h>

int main(void) {
    unsigned long total = 0, v;
    long n, i;
    if (scanf("%ld", &n) != 1) return 1;
    for (i = 0; i < n; i++) {
        if (scanf("%lu", &v) != 1) return 1;
        total += v;   /* overflows a 32-bit unsigned long */
    }
    printf("%lu\n", total);
    return 0;
}
