#include <stdio.h>
#include <clearn.h>

const char *standard_name(long version);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        puts(standard_name(v));
    }
    clearn_measure_end();

    return 0;
}
