#include <stdio.h>
#include "clock.h"
#include <clearn.h>



int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        Clock t;
        int sec;
        if (scanf("%d %d %d %d", &t.h, &t.m, &t.s, &sec) != 4) return 1;
        Clock r = clock_add(t, sec);
        printf("%02d:%02d:%02d\n", r.h, r.m, r.s);
    }
    clearn_measure_end();
    return 0;
}
