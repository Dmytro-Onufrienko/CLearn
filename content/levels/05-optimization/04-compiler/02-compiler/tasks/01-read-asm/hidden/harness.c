#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

int mystery(const int16_t *a, int n, int limit);

int main(void) {
    int n, limit;
    if (scanf("%d %d", &n, &limit) != 2) return 1;
    int16_t *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) {
        int v;
        if (scanf("%d", &v) != 1) return 1;
        a[i] = (int16_t)v;
    }
    clearn_measure_begin();
    int r = mystery(a, n, limit);
    clearn_measure_end();
    printf("%d\n", r);
    free(a);
    return 0;
}
