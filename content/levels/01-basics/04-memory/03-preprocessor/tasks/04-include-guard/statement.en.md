---
title: "Sensor header"
---

## What to do

Write the header `sensor.h` for a sensor module. It must contain:

- a constant `SENSOR_MAX` with the value 4095 (the largest reading of a 12-bit ADC);
- a type `Reading` — a structure with fields `int id` and `int value`;
- a function `static inline int sensor_valid(Reading r)` that returns 1 if `value` is from 0 to `SENSOR_MAX`
  inclusive, and 0 otherwise.

The header is included into one program twice, so it needs an include guard.

## What is given

A hidden program includes `sensor.h` and then `filter.h`, which also contains `#include "sensor.h"`:

```c
static inline int filter_count_valid(const Reading *r, int n);
```

For every reading it prints whether it is valid, and at the end how many were valid and `SENSOR_MAX`. You do not read
anything from the keyboard.

## Input

The hidden program reads the first line — the number of readings q (1 ≤ q ≤ 100), then q lines `id value`: integers
from −10⁶ to 10⁶.

## Output

For every reading — `id ok` or `id bad`. The last line is `valid k of q, max 4095`.

## Example explained

100 lies between 0 and 4095 — `1 ok`. 4096 is greater than `SENSOR_MAX` — `2 bad`. −1 is less than 0 — `3 bad`. One
of the three is valid.

## Edge cases

The bounds 0 and 4095 are valid. Without an include guard the second inclusion of `sensor.h` defines `Reading` a
second time, and the program does not compile.
