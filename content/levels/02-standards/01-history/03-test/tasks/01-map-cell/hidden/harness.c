#include <stdio.h>
#include <clearn.h>

long cell_index(long x, long y, long size, long width);

int main(void) {
    int q, i;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (i = 0; i < q; i++) {
        long x, y, size, width;
        if (scanf("%ld %ld %ld %ld", &x, &y, &size, &width) != 4) return 1;
        printf("%ld\n", cell_index(x, y, size, width));
    }
    clearn_measure_end();
    return 0;
}
