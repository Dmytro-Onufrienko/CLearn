#include <stdio.h>
#include <clearn.h>

int wrap_heading(long deg);

int main(void) {
    int q, i;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (i = 0; i < q; i++) {
        long d;
        if (scanf("%ld", &d) != 1) return 1;
        printf("%d\n", wrap_heading(d));
    }
    clearn_measure_end();
    return 0;
}
