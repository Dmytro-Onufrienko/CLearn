#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

int count_in_range(const int a[], int n, int x, int y);

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 1;
    if (scanf("%d", &q) != 1) return 1;
    int *x = malloc(q * sizeof *x), *y = malloc(q * sizeof *y), *out = malloc(q * sizeof *out);
    if (!x || !y || !out) return 1;
    for (int i = 0; i < q; i++) if (scanf("%d %d", &x[i], &y[i]) != 2) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) out[i] = count_in_range(a, n, x[i], y[i]);
    clearn_measure_end();
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    free(a); free(x); free(y); free(out);
    return 0;
}
