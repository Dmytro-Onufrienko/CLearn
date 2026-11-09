#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

int dedupe(int *a, int n);

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    int k = dedupe(a, n);
    clearn_measure_end();
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d%c", a[i], i == k - 1 ? '\n' : ' ');
    free(a);
    return 0;
}
