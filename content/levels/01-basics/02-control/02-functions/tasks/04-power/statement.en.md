---
title: "Power"
---

## What to do

Write a function that raises an integer to a non-negative integer power. It is needed, for example, to compute the
factor 10ᵏ when converting units.

## What is given

```c
long long power(int base, int exp);
```

The hidden program reads the queries, calls `power` for each and prints the result. You do not need to read anything
from the keyboard — write only the function. Do not use `pow` from `<math.h>`: it works with `double` and loses
precision for large powers.

## Input

The function receives the base `base` (−10 ≤ base ≤ 10) and the exponent `exp` (0 ≤ exp ≤ 18). The hidden program reads
the number of queries q (1 ≤ q ≤ 100 000), then q lines `base exp`.

## Output

The function returns base to the power exp. Any number to the power 0 equals 1 (0⁰ is also taken as 1). The program
prints every result on its own line.

## Example explained

2³ = 2 · 2 · 2 = 8; (−3)² = 9; 5⁰ = 1.

## Edge cases

The hidden tests include exponent 0, a negative base in an odd power and 10¹⁸ (does not fit in an `int` but fits in a
`long long`).
