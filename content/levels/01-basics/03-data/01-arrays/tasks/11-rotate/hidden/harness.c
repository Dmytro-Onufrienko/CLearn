#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

void rotate_right(int a[], int n, int k);

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 1;
    int *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    rotate_right(a, n, k);
    clearn_measure_end();
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i == n - 1 ? '\n' : ' ');
    free(a);
    return 0;
}
