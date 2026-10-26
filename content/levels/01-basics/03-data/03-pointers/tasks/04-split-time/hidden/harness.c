#include <stdio.h>
#include <clearn.h>

void split_time(int total, int *h, int *m, int *s);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int total;
        if (scanf("%d", &total) != 1) return 1;
        int h = -1, m = -1, s = -1;
        split_time(total, &h, &m, &s);
        printf("%d %d %d\n", h, m, s);
    }
    clearn_measure_end();
    return 0;
}
