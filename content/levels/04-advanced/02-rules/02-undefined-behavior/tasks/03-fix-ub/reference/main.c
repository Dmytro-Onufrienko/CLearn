#include <stdint.h>
#include <stdio.h>

int main(void) {
    int n, x;
    if (scanf("%d %d", &n, &x) != 2) return 1;
    int min = x, max = x;
    uint32_t sum = (uint32_t)x;
    for (int i = 1; i < n; i++) {
        if (scanf("%d", &x) != 1) return 1;
        if (x < min) min = x;
        if (x > max) max = x;
        sum += (uint32_t)x;
    }
    printf("%d %d %08lx\n", min, max, (unsigned long)sum);
    return 0;
}
