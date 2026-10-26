---
title: "Dividing negatives"
---

## What to do

In C89 the result of `-7 / 2` depended on the compiler: −3 or −4. Since C99 integer division always drops the
fraction (−3). A sector or map cell number needs something else — rounding **down**: ⌊−7 / 2⌋ = −4. Write a function
that computes ⌊a / b⌋ and gives the same result under any standard, that is, does not rely on the rounding direction
of `/`.

## What is given

```c
int floor_div(int a, int b);
```

A hidden program calls the function for each pair and prints the result. You do not need to read anything from the
keyboard.

## Input

The first line is the number of pairs q (1 ≤ q ≤ 100). Then q lines with two integers `a b`: `b ≠ 0`, both within
`int`, the result does not overflow.

## Output

For each pair, a line with ⌊a / b⌋.

## Example explained

7 / 2 = 3.5, down — 3. −7 / 2 = −3.5, down — −4 (not −3, which `/` gives in C99).

## Edge cases

A negative divisor, exact division (then no correction is needed), zero numerator, |a| < |b| with different signs.
