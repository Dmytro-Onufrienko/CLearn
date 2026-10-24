#include <stdio.h>

static inline double square(int x) {
    return (double)x * x;
}

int main(void) {
    int n, i, x;
    double sum = 0;
    if (scanf("%d", &n) != 1) return 1;
    for (i = 0; i < n; i++) {
        if (scanf("%d", &x) != 1) return 1;
        sum += square(x);
    }
    printf("%.0f\n", sum);
    return 0;
}
