#include <stdio.h>

void print_standard(void);
long floor_div(long a, long b);
double mean(long sum, int n);
int count_above(const int *a, int n, int limit);

int main(void) {
    static int a[100000];
    int n, t, i;
    long sum = 0;
    if (scanf("%d %d", &n, &t) != 2 || n < 1 || n > 100000) return 1;
    for (i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
        sum += a[i];
    }
    print_standard();
    printf("mean %.2f\n", mean(sum, n));
    printf("floor %ld\n", floor_div(sum, n));
    printf("above %d\n", count_above(a, n, t));
    return 0;
}

void print_standard(void) {
#ifdef __STDC_VERSION__
    printf("standard %ld\n", (long)__STDC_VERSION__);
#else
    printf("standard C89\n");
#endif
}

long floor_div(long a, long b) {
    long q = a / b;
    if (a % b != 0 && (a < 0) != (b < 0)) q--;
    return q;
}

double mean(long sum, int n) {
    return (double)sum / n;
}

int count_above(const int *a, int n, int limit) {
    int i, count = 0;
    for (i = 0; i < n; i++)
        if (a[i] > limit) count++;
    return count;
}
