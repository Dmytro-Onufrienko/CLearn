---
title: "A settings table"
---

The header `modes.h` (do not change it) declares the flight modes and a table of limits:

```c
enum mode { MODE_RETURN, MODE_SPORT, MODE_HOVER, MODE_CRUISE, MODE_LANDING, MODE_COUNT };

typedef struct {
    int max_speed;      /* m/s */
    int max_altitude;   /* m */
} ModeLimits;

extern const ModeLimits LIMITS[MODE_COUNT];
```

In `limits.c` define `LIMITS` with these values:

| Mode | Speed | Altitude |
|---|---|---|
| `MODE_SPORT` | 25 | 120 |
| `MODE_CRUISE` | 15 | 300 |
| `MODE_HOVER` | 0 | 50 |
| `MODE_RETURN` | 12 | 100 |

`MODE_LANDING` is not configured yet — zeros. The order of the `enum` may change in the next firmware version, so the
table must not depend on it.

A hidden program prints the limits of modes by their numbers.
