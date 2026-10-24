#include "modes.h"

const ModeLimits LIMITS[MODE_COUNT] = {
    [MODE_SPORT] = { .max_speed = 25, .max_altitude = 120 },
    [MODE_CRUISE] = { .max_speed = 15, .max_altitude = 300 },
    [MODE_HOVER] = { .max_speed = 0, .max_altitude = 50 },
    [MODE_RETURN] = { .max_speed = 12, .max_altitude = 100 },
};
