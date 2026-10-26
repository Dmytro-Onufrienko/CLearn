---
title: "A height map, twice coarser"
---

## What to do

A terrain height map is a `rows × cols` table of integers (metres relative to the take-off point, so some are
negative). To send it to the ground station it is halved along each axis: each 2 × 2 block is replaced by the mean of
its four heights, rounded **down**. The sizes are known only at run time: keep the map in memory from `malloc` through
a pointer to a variable length array `int (*h)[cols]`.

## Input

The first line is `rows` and `cols`, both even (2 ≤ rows, cols ≤ 500). Then `rows` lines of `cols` integers separated
by spaces, each from −10⁴ to 10⁴.

## Output

`rows / 2` lines of `cols / 2` numbers separated by spaces — ⌊block sum / 4⌋ for each 2 × 2 block, block rows from top
to bottom, left to right within a row.

## Example explained

A 2 × 4 map has two blocks. The first: 1 + 2 + 5 + 6 = 14, 14 / 4 = 3.5, down — 3. The second: −1 − 2 − 3 + 0 = −6,
−6 / 4 = −1.5, down — −2 (division `/` would give −1).

## Edge cases

A 2 × 2 map, narrow maps (2 rows or 2 columns) — they reveal mixing up rows and columns, negative sums divisible and not
divisible by 4.
