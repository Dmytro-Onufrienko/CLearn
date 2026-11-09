#include "sensors.h"

void sensor_stats(const Reading r[], int n, SensorStats out[SENSORS]) {
    for (int k = 0; k < SENSORS; k++) out[k] = (SensorStats){ 0 };
    for (int i = 0; i < n; i++) {
        SensorStats *s = &out[r[i].sensor];
        int v = r[i].value;
        if (s->count == 0 || v < s->min) s->min = v;
        if (s->count == 0 || v > s->max) s->max = v;
        s->sum += v;
        s->count++;
    }
}
