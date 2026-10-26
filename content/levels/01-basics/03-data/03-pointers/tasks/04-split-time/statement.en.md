---
title: "Hours, minutes, seconds"
---

## What to do

The flight timer counts seconds, but the screen must show hours, minutes and seconds. The function has to return three
results, so it takes three pointers and writes the answers through them.

## What is given

```c
void split_time(int total, int *h, int *m, int *s);
```

The hidden program reads the queries, calls `split_time(total, &h, &m, &s)` for each and prints `h m s`. You do not need
to read anything from the keyboard — write only the function.

## Input

The function receives the number of seconds `total` (0 ≤ total ≤ 1 000 000 000) and three pointers to `int` variables.
The hidden program reads the number of queries q (1 ≤ q ≤ 100 000), then q numbers, one per line.

## Output

The function writes the whole hours into `*h`, the minutes (0…59) into `*m` and the seconds (0…59) into `*s`. There can
be any number of hours. The program prints the three numbers separated by spaces for each query.

## Example explained

3725 seconds: 3725 / 3600 = 1 hour, with 125 seconds left, which is 2 minutes and 5 seconds. The output is `1 2 5`.

## Edge cases

The hidden tests include 0 seconds, exactly one hour (`1 0 0`), 59 seconds and the largest value.
