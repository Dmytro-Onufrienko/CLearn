#include <stdio.h>

int main(void) {
    int values[1000000];
    int n, min, max, sum;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i <= n; i++) {
        scanf("%d", &values[i]);
        if (values[i] < min) min = values[i];
        if (values[i] > max) max = values[i];
        sum += values[i];
    }
    printf("%d %d %08x\n", min, max, (unsigned)sum);
    return 0;
}
