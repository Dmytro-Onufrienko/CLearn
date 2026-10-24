#include <stdio.h>

typedef int bool;
#define true 1
#define false 0

static bool in_range(v, lo, hi)
    int v, lo, hi;
{
    return v >= lo && v <= hi;
}

int main(void) {
    int n, x, count = 0;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &x) != 1) return 1;
        if (in_range(x, -100, 100) == true) count++;
    }
    printf("%d\n", count);
    return 0;
}
