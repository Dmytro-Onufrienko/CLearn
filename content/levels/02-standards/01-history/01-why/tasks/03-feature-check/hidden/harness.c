#include <stdio.h>
#include <clearn.h>

int has_feature(long version, const char *feature);

int main(void) {
    int q, i;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (i = 0; i < q; i++) {
        long v;
        char name[32];
        int r;
        if (scanf("%ld %31s", &v, name) != 2) return 1;
        r = has_feature(v, name);
        puts(r < 0 ? "unknown" : r ? "yes" : "no");
    }
    clearn_measure_end();
    return 0;
}
