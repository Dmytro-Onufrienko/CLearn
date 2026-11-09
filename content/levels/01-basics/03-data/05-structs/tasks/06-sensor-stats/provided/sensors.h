#ifndef SENSORS_H
#define SENSORS_H

#define SENSORS 16

typedef struct {
    int sensor;   /* 0 .. SENSORS - 1 */
    int value;
} Reading;

typedef struct {
    int count;
    int min, max;
    long long sum;
} SensorStats;

void sensor_stats(const Reading r[], int n, SensorStats out[SENSORS]);

#endif
