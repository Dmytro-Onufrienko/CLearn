#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

long long best_segment(const int a[], int n);

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    long long r = best_segment(a, n);
    clearn_measure_end();
    printf("%lld\n", r);
    free(a);
    return 0;
}
