---
title: "Exact formats"
---

## What to do

Write a function that prints a telemetry frame on one line. The code must be right on any platform, so use the
formats from `<inttypes.h>`.

## What is given

```c
void print_frame(uint64_t timestamp_us, int8_t temperature, uint16_t voltage_mv, int32_t altitude_cm);
```

A hidden program reads frames and calls the function for each. You do not need to read anything from the keyboard.

## Input

The first line is the number of frames q (1 ≤ q ≤ 100). Then q lines with four integers: time in microseconds (from 0
to 2⁶⁴ − 1), temperature (from −128 to 127), voltage in millivolts (from 0 to 65535), altitude in centimetres (within
`int32_t`).

## Output

For each frame, a line `t=<time> temp=<temperature> v=<voltage> alt=<altitude>`.

## Example explained

The time 5,000,000,000 µs is larger than 2³², so only `PRIu64` prints it; the voltage 40000 does not fit `int16_t`, but
it is a `uint16_t` — unsigned.

## Edge cases

The largest and smallest values of each type: 2⁶⁴ − 1, −128, 65535, −2³¹.
