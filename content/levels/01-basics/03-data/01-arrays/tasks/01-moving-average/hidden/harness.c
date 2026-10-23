#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

long long best_window(const int *a, int n, int k);

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 1;
    int *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    long long best = best_window(a, n, k);
    clearn_measure_end();
    printf("%.2f\n", (double)best / k);
    free(a);
    return 0;
}
