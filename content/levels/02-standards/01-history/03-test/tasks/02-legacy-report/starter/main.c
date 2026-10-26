#include <stdio.h>

int main(void) {
    static int a[100000];
    int n, t, i;
    long sum = 0;
    if (scanf("%d %d", &n, &t) != 2 || n < 1 || n > 100000) return 1;
    for (i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
        sum += a[i];
    }
    printf("standard %ld\n", (long)__STDC_VERSION__);
    printf("mean %.2f\n", mean(sum, n));
    printf("floor %ld\n", sum / n);
    printf("above %d\n", count_above(a, n, t));
    return 0;
}

double mean(sum, n)
    long sum;
    int n;
{
    return (double)sum / n;
}

count_above(a, n, limit)
    int *a;
    int n, limit;
{
    int i, count = 0;
    for (i = 0; i < n; i++)
        if (a[i] > limit) count++;
    return count;
}
