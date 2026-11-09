---
title: "Mission clock"
---

## What to do

The mission time is stored in a `Clock` structure with hours, minutes and seconds. Write a function that adds a given
number of seconds to a time and returns the new time; this is how you find out when the drone will be back. After
23:59:59 comes 00:00:00.

## What is given

The file `clock.h` (already included in the hidden program; include it in your file too with `#include "clock.h"`):

```c
typedef struct {
    int h, m, s;
} Clock;

Clock clock_add(Clock t, int seconds);
```

The hidden program reads the queries, calls `clock_add` and prints the result as `HH:MM:SS`. You do not need to read
anything from the keyboard — write only the function.

## Input

The function receives a valid time `t` (0 ≤ h ≤ 23, 0 ≤ m ≤ 59, 0 ≤ s ≤ 59) and a number of seconds `seconds`
(0 ≤ seconds ≤ 1 000 000 000). The hidden program reads the number of queries q (1 ≤ q ≤ 100 000), then q lines
`h m s seconds`.

## Output

The function returns a `Clock` structure with the new time within one day: hours 0…23, minutes and seconds 0…59. The
program prints every result as `HH:MM:SS`.

## Example explained

10:59:30 plus 45 seconds: 30 + 45 = 75 seconds, which is 1 minute and 15 seconds; 59 + 1 = 60 minutes, which is 1 hour
and 0 minutes. The result is `11:00:15`.

## Edge cases

The hidden tests include adding 0 seconds, crossing midnight and a number of seconds spanning many days.
