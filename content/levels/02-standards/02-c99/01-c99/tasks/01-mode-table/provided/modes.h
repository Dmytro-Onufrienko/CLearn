#ifndef MODES_H
#define MODES_H

enum mode { MODE_RETURN, MODE_SPORT, MODE_HOVER, MODE_CRUISE, MODE_LANDING, MODE_COUNT };

typedef struct {
    int max_speed;      /* m/s */
    int max_altitude;   /* m */
} ModeLimits;

extern const ModeLimits LIMITS[MODE_COUNT];

#endif
