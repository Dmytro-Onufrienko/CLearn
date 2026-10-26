---
title: "A map cell"
---

## What to do

A navigation map is split into square cells with a side of `size` metres. Horizontally the map wraps around in a ring
of `width` columns: after the last column comes column zero again, and before column zero comes the last one.
Vertically the rows are numbered without limits, and below zero they are negative. Write a function that returns the
cell number for a point (x, y): `row · width + column`. The code must give the same result under any standard — from
C89 to C23.

## What is given

```c
long cell_index(long x, long y, long size, long width);
```

The row is ⌊y / size⌋ (rounded down). The column is ⌊x / size⌋ brought into the range from 0 to `width − 1`. A hidden
program calls the function for each point and prints the result. You do not need to read anything from the keyboard.

## Input

The first line is the number of points q (1 ≤ q ≤ 100). Then q lines `x y size width`: x from −10⁹ to 10⁹, y from
−10⁶ to 10⁶, `size` from 1 to 10⁶, `width` from 1 to 1000.

## Output

For each point, the cell number.

## Example explained

The point (250, −50), 100 m cells, 8 columns: ⌊250 / 100⌋ = 2 — column 2; ⌊−50 / 100⌋ = −1 — row −1. The number is
−1 · 8 + 2 = −6. The point (−1, −1) lies left of zero: column ⌊−1 / 100⌋ = −1, that is the last one, 7; row −1; number
−1.

## Edge cases

Points on cell borders, negative coordinates, multiples of `size`, a column equal to `width` (becomes zero), a single
column, large negative x.
