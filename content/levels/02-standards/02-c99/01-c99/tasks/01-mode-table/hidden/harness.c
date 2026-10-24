#include <stdio.h>
#include <clearn.h>

#include "modes.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int m;
        if (scanf("%d", &m) != 1 || m < 0 || m >= MODE_COUNT) return 1;
        printf("%d %d\n", LIMITS[m].max_speed, LIMITS[m].max_altitude);
    }
    clearn_measure_end();
    return 0;
}
