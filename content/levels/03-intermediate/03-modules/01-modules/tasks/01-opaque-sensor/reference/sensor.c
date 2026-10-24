#include <stdio.h>
#include <stdlib.h>

#include "sensor.h"

struct Sensor {
    char name[16];
    int min, max, last;
    unsigned rejected;
};

Sensor *sensor_create(const char *name, int min, int max) {
    if (min > max) return NULL;
    Sensor *s = calloc(1, sizeof *s);
    if (!s) return NULL;
    snprintf(s->name, sizeof s->name, "%s", name);
    s->min = min;
    s->max = max;
    return s;
}

void sensor_destroy(Sensor *s) {
    free(s);
}

bool sensor_update(Sensor *s, int value) {
    if (value < s->min || value > s->max) {
        s->rejected++;
        return false;
    }
    s->last = value;
    return true;
}

int sensor_last(const Sensor *s) {
    return s->last;
}

unsigned sensor_rejected(const Sensor *s) {
    return s->rejected;
}

const char *sensor_name(const Sensor *s) {
    return s->name;
}
