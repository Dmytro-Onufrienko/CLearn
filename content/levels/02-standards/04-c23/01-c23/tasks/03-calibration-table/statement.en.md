---
title: "A compile-time table"
---

## What to do

A thermistor is connected to a 12-bit ADC. The temperature in tenths of a degree is given by a table of 9 points every
512 counts:

| `raw` | 0 | 512 | 1024 | 1536 | 2048 | 2560 | 3072 | 3584 | 4096 |
|---|---|---|---|---|---|---|---|---|---|
| °C × 10 | −400 | −210 | −80 | 30 | 140 | 260 | 400 | 580 | 850 |

Write a function that converts a count into a temperature by linear interpolation between neighbouring points with
integer division: `T[i] + (T[i+1] − T[i]) · (raw − 512·i) / 512`, where `i = raw / 512`. Describe the step and the
number of points as `constexpr` constants, and check with `static_assert` that the number of points matches the table
size. The standard in this task is fixed: C23.

## What is given

```c
int calibrate(int raw);
```

A hidden program calls the function for each count and prints the result. You do not need to read anything from the
keyboard.

## Input

The first line is the number of counts q (1 ≤ q ≤ 100). Then q lines, each with `raw` from 0 to 4095.

## Output

For each count, the temperature in tenths of a degree as an integer.

## Example explained

256 is halfway between the points 0 (−400) and 512 (−210): −400 + 190 · 256 / 512 = −400 + 95 = −305. 2048 matches a
table point exactly: 140.

## Edge cases

The first count 0, the last count 4095 (interpolation between the two last points), a count between points with a
fractional part to drop.
