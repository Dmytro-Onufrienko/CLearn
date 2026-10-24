## Direction

The table in the statement is not in `enum` order — positional initialization easily mixes up the rows.

## Key idea

C99 lets you name the index: `[MODE_SPORT] = { 25, 120 }`. Elements not mentioned become zeros.

## Near solution

`const ModeLimits LIMITS[MODE_COUNT] = { [MODE_SPORT] = { .max_speed = 25, .max_altitude = 120 }, … };` and `#include "modes.h"` at the top.
