#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>
#include "sensors.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    Reading *r = malloc(n * sizeof *r);
    if (!r) return 1;
    for (int i = 0; i < n; i++) if (scanf("%d %d", &r[i].sensor, &r[i].value) != 2) return 1;
    SensorStats out[SENSORS];
    memset(out, 0x5A, sizeof out);   /* garbage, like an uninitialized local array */
    clearn_measure_begin();
    sensor_stats(r, n, out);
    clearn_measure_end();
    for (int k = 0; k < SENSORS; k++)
        if (out[k].count > 0)
            printf("%d %d %d %d %lld\n", k, out[k].count, out[k].min, out[k].max, out[k].sum / out[k].count);
    free(r);
    return 0;
}
