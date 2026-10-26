---
title: "Route length"
---

## What to do

A drone flies a route from the first point to the last along straight lines between neighbouring points. Compute the
length of the route. Describe a point with `struct point { int x, y; }` and keep only the previous point.

## Input

The first line is an integer n (1 ≤ n ≤ 1 000 000), the number of points. Then n lines: the point's coordinates `x y` in
metres, integers from −1 000 000 to 1 000 000.

## Output

The route length with two digits after the decimal point (`%.2f`). The drone does not fly back from the last point to the
first.

## Example explained

From (0, 0) to (3, 4): √(3² + 4²) = 5. From (3, 4) to (3, 0): 4. Total 9 — the answer is `9.00`.

## Edge cases

The hidden tests include a single point (length 0), points in opposite corners of the area (squares of differences do
not fit in an `int`) and a route along three sides of a square.
