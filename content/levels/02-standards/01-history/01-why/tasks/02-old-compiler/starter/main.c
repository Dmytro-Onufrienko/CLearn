#include <stdio.h>

static inline long long square(int x) {
    return (long long)x * x;
}

static long long sum_squares(const int *restrict a, int n) {
    long long sum = 0;
    for (int i = 0; i < n; i++) sum += square(a[i]);   // C99 style
    return sum;
}

int main(void) {
    static int a[1000000];
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    printf("%lld\n", sum_squares(a, n));
    return 0;
}
