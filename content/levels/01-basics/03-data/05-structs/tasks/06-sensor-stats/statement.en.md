---
title: "Sensor statistics"
---

## What to do

There are 16 sensors on board, and all of them write `Reading { sensor, value }` records into a shared log. For
each sensor compute the number of records, the minimum, the maximum and the sum. A table of structs indexed by the
sensor number does it in one pass.

## What is given

The types and the prototype are in `sensors.h` (read-only):

```c
void sensor_stats(const Reading r[], int n, SensorStats out[SENSORS]);
```

Fill all 16 elements of `out`: a sensor without records has `count` = 0 (its `min`/`max` do not matter). The `out`
array arrives **unfilled**, full of garbage. The hidden program prints a line for each sensor with records.

## Input

1 ≤ n ≤ 100 000, sensor numbers from 0 to 15, −10⁹ ≤ value ≤ 10⁹. The program reads n and n pairs
`sensor value`.

## Output

For each sensor with records, in increasing order: `number count minimum maximum average`, where the average is
the integer part of sum / count (truncated, as in C).

## Example explained

Records (3, 10), (0, −5), (3, 30), (3, 20): sensor 0 is `0 1 -5 -5 -5`, sensor 3 is `3 3 10 30 20`.

## Edge cases

Only negative values (the minimum cannot start at 0), one record, sensors without records, sums up to 10¹⁴.
