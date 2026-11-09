---
title: "Radio silence windows"
---

## What to do

Several on-board systems announce radio silence windows `[start, end]` (seconds since launch). Windows that
overlap or touch must be merged into one, so the radio module knows when to stay silent. The windows are already
sorted by start.

## What is given

The type and the prototype are in `intervals.h` (read-only):

```c
int merge_intervals(Interval a[], int n);
```

Merge the windows **in place**: return their number k, and after the call `a[0..k-1]` holds the merged windows by
increasing start. The hidden program prints the result.

## Input

1 ≤ n ≤ 100 000, 0 ≤ start ≤ end ≤ 10⁹, windows sorted by non-decreasing `start`. The program reads n and n
pairs `start end`.

## Output

k lines `start end`.

## Example explained

[1, 5], [3, 7], [8, 10], [10, 12], [20, 21] → [1, 7], [8, 12], [20, 21]: the first two overlap, [8, 10] and
[10, 12] touch at second 10.

## Edge cases

A window fully inside the previous one ([1, 10] and [2, 3] → [1, 10]), equal starts, one window, no overlaps,
everything merges into one.
