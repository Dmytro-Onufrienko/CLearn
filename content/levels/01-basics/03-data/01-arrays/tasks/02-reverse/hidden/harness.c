#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

void reverse(int *a, int n);

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    clearn_measure_begin();
    reverse(a, n);
    clearn_measure_end();
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    free(a);
    return 0;
}
