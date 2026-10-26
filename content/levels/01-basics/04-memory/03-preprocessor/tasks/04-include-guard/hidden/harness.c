#include <stdio.h>
#include <clearn.h>

#include "sensor.h"
#include "filter.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    int valid = 0;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        Reading r;
        if (scanf("%d %d", &r.id, &r.value) != 2) return 1;
        printf("%d %s\n", r.id, sensor_valid(r) ? "ok" : "bad");
        valid = filter_count_valid(&r, 1) + valid;
    }
    clearn_measure_end();
    printf("valid %d of %d, max %d\n", valid, q, SENSOR_MAX);
    return 0;
}
