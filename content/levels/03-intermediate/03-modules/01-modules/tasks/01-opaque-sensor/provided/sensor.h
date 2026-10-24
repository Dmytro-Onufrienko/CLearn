#ifndef SENSOR_H
#define SENSOR_H

#include <stdbool.h>

typedef struct Sensor Sensor;

/* NULL if min > max or out of memory; the name is copied (up to 15 characters). */
Sensor *sensor_create(const char *name, int min, int max);
void sensor_destroy(Sensor *s);                 /* NULL is allowed */
/* Stores a value within [min, max] as the last one; otherwise counts it as rejected and returns false. */
bool sensor_update(Sensor *s, int value);
int sensor_last(const Sensor *s);               /* 0 before the first accepted value */
unsigned sensor_rejected(const Sensor *s);
const char *sensor_name(const Sensor *s);

#endif
