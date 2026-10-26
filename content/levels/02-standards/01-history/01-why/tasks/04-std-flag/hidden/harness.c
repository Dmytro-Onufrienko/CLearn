#include <stdio.h>
#include <clearn.h>

long std_version(const char *flag, int *gnu);

int main(void) {
    int q, i;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (i = 0; i < q; i++) {
        char flag[64];
        int gnu = -1;
        long v;
        if (scanf("%63s", flag) != 1) return 1;
        v = std_version(flag, &gnu);
        if (v < 0) puts("-1");
        else printf("%ld %s\n", v, gnu ? "gnu" : "iso");
    }
    clearn_measure_end();
    return 0;
}
