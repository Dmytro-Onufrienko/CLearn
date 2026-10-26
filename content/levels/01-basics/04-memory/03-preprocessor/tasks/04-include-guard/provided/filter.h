#ifndef FILTER_H
#define FILTER_H

#include "sensor.h"

static inline int filter_count_valid(const Reading *r, int n) {
    int k = 0;
    for (int i = 0; i < n; i++) k += sensor_valid(r[i]);
    return k;
}

#endif
