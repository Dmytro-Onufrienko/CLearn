#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

int missing(const int *a, int n);

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n - 1; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    int m = missing(a, n);
    clearn_measure_end();
    printf("%d\n", m);
    free(a);
    return 0;
}
