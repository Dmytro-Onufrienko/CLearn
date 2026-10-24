#include <stdint.h>
#include <stdio.h>

int main(void) {
    int n, x, min = 0, max = 0;
    uint32_t sum = 0;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &x) != 1) return 1;
        if (x < min) min = x;
        if (x > max) max = x;
        sum += (uint32_t)x;
    }
    printf("%d %d %08lx\n", min, max, (unsigned long)sum);
    return 0;
}
