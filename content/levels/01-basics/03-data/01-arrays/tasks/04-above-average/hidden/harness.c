#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

int count_above_average(const int a[], int n);

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    int r = count_above_average(a, n);
    clearn_measure_end();
    printf("%d\n", r);
    free(a);
    return 0;
}
