#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

void range_sums(const int a[], int n, const int l[], const int r[], int q, long long prefix[], long long out[]);

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc(n * sizeof *a);
    long long *prefix = malloc((n + 1) * sizeof *prefix);
    if (!a || !prefix) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 1;
    if (scanf("%d", &q) != 1) return 1;
    int *l = malloc(q * sizeof *l), *r = malloc(q * sizeof *r);
    long long *out = malloc(q * sizeof *out);
    if (!l || !r || !out) return 1;
    for (int i = 0; i < q; i++) if (scanf("%d %d", &l[i], &r[i]) != 2) return 1;
    clearn_measure_begin();
    range_sums(a, n, l, r, q, prefix, out);
    clearn_measure_end();
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    free(a); free(prefix); free(l); free(r); free(out);
    return 0;
}
