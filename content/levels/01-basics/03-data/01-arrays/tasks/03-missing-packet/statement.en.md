---
title: "Missing packet number"
---

## What to do

Packets are numbered from 1 to n and all of them arrived except one, in any order. Find the number of the missing one
without an extra array.

## What is given

```c
int missing(const int *a, int n);
```

A hidden program reads the numbers into an array, calls `missing` and prints the result. You do not read anything from
the keyboard.

## Input

The function gets n (1 ≤ n ≤ 1 000 000) and an array `a` of n − 1 distinct numbers from 1 to n. The hidden program
reads n on the first line and n − 1 numbers separated by spaces on the second (for n = 1 the second line is empty).

## Output

The function returns the missing number; the program prints it.

## Example explained

n = 5, received 3 1 5 2. The sum 1 + 2 + 3 + 4 + 5 = 15, the received ones add up to 11, so `4` is missing.

## Edge cases

The hidden tests include n = 1 (no packet arrived) and a missing first number. The sum 1…n for n = 10⁶ does not fit in
an `int`.
