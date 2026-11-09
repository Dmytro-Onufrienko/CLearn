#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

void merge(const int a[], int n, const int b[], int m, int out[]);

int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc((n + 1) * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 1;
    if (scanf("%d", &m) != 1) return 1;
    int *b = malloc((m + 1) * sizeof *b), *out = malloc((n + m) * sizeof *out);
    if (!b || !out) return 1;
    for (int i = 0; i < m; i++) if (scanf("%d", &b[i]) != 1) return 1;
    clearn_measure_begin();
    merge(a, n, b, m, out);
    clearn_measure_end();
    for (int i = 0; i < n + m; i++) printf("%d%c", out[i], i == n + m - 1 ? '\n' : ' ');
    free(a); free(b); free(out);
    return 0;
}
