#include <stdio.h>
#if __STDC_VERSION__ < 202311L
#include <stdbool.h>
#endif

static bool in_range(int v, int lo, int hi) {
    return v >= lo && v <= hi;
}

int main(void) {
    int n, x, count = 0;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &x) != 1) return 1;
        if (in_range(x, -100, 100)) count++;
    }
    printf("%d\n", count);
    return 0;
}
