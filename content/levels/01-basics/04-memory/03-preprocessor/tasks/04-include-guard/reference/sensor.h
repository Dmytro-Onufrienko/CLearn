#ifndef SENSOR_H
#define SENSOR_H

#define SENSOR_MAX 4095

typedef struct {
    int id;
    int value;
} Reading;

static inline int sensor_valid(Reading r) {
    return r.value >= 0 && r.value <= SENSOR_MAX;
}

#endif
