#include <stdio.h>
#include <stdlib.h>

#include "sensor.h"

struct Sensor {
    int dummy;   /* your fields */
};

Sensor *sensor_create(const char *name, int min, int max) {
    return NULL;
}

void sensor_destroy(Sensor *s) {
    free(s);
}

bool sensor_update(Sensor *s, int value) {
    return false;
}

int sensor_last(const Sensor *s) {
    return 0;
}

unsigned sensor_rejected(const Sensor *s) {
    return 0;
}

const char *sensor_name(const Sensor *s) {
    return "";
}
