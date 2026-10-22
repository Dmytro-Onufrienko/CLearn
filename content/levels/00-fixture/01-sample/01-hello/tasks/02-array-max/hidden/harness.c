#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "max.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc(n * sizeof *a);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    int m = max_of(a, n);
    clearn_measure_end();
    printf("%d\n", m);
    free(a);
    return 0;
}
