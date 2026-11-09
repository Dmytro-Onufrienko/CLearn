#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>
#include "intervals.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    Interval *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d %d", &a[i].start, &a[i].end) != 2) return 1;
    clearn_measure_begin();
    int k = merge_intervals(a, n);
    clearn_measure_end();
    for (int i = 0; i < k; i++) printf("%d %d\n", a[i].start, a[i].end);
    free(a);
    return 0;
}
