#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

int *keep_in_range(const int *a, int n, int lo, int hi, int *count);

int main(void) {
    int n, lo, hi;
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 1;
    int *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    int count = -1;
    clearn_measure_begin();
    int *kept = keep_in_range(a, n, lo, hi, &count);
    clearn_measure_end();
    if (count > 0 && (!kept || kept == a)) {
        puts("not a copy");
        return 0;
    }
    memset(a, 0, (n > 0 ? n : 1) * sizeof *a);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf(i ? " %d" : "%d", kept[i]);
    printf("\n");
    free(kept);
    free(a);
    return 0;
}
