---
title: "A settings table"
---

## What to do

In `limits.c` define the table of flight mode limits `LIMITS` with these values:

| Mode | Speed, m/s | Altitude, m |
|---|---|---|
| `MODE_SPORT` | 25 | 120 |
| `MODE_CRUISE` | 15 | 300 |
| `MODE_HOVER` | 0 | 50 |
| `MODE_RETURN` | 12 | 100 |

`MODE_LANDING` is not configured yet — zeros. The order of the `enum` may change in the next firmware version, so the
table must not depend on it.

## What is given

The header `modes.h` (do not change it):

```c
enum mode { MODE_RETURN, MODE_SPORT, MODE_HOVER, MODE_CRUISE, MODE_LANDING, MODE_COUNT };

typedef struct {
    int max_speed;      /* m/s */
    int max_altitude;   /* m */
} ModeLimits;

extern const ModeLimits LIMITS[MODE_COUNT];
```

A hidden program prints the limits of modes by their numbers. You do not need to read anything from the keyboard.

## Input

The first line is the number of queries q (1 ≤ q ≤ 100). The second is q mode numbers separated by spaces, each from
0 to `MODE_COUNT − 1`.

## Output

For each query, a line `speed altitude` from the table.

## Example explained

Number 1 is `MODE_SPORT` (25 and 120), number 3 is `MODE_CRUISE` (15 and 300).

## Edge cases

The mode `MODE_LANDING`, missing from the table (zeros), and `MODE_HOVER` with zero speed.
