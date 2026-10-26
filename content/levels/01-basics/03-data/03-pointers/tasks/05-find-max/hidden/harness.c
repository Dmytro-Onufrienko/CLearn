#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

int *find_max(int *a, int n);

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    int *p = find_max(a, n);
    clearn_measure_end();
    if (p < a || p >= a + n) {
        printf("pointer outside the array\n");
        return 0;
    }
    printf("%d %d\n", (int)(p - a), *p);
    free(a);
    return 0;
}
