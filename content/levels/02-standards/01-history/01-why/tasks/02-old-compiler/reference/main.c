#include <stdio.h>

int main(void) {
    int n, i, x;
    double sum = 0;
    if (scanf("%d", &n) != 1) return 1;
    for (i = 0; i < n; i++) {
        if (scanf("%d", &x) != 1) return 1;
        sum += (double)x * x;
    }
    printf("%.0f\n", sum);
    return 0;
}
