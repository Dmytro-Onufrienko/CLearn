---
title: "Merging two logs"
---

## What to do

Two receivers record packet timestamps, each in ascending order. Merge both logs into one sorted log in a single
pass, without sorting again.

## What is given

```c
void merge(const int a[], int n, const int b[], int m, int out[]);
```

`a` and `b` are sorted in non-decreasing order, `out` has room for n + m elements. The hidden program reads the input, calls your function and prints the result. Write only the function.

## Input

0 ≤ n, m ≤ 100 000, n + m ≥ 1, timestamps from 0 to 10⁹. The program reads n and n numbers, then m and m
numbers.

## Output

n + m numbers separated by spaces — both logs merged in non-decreasing order.

## Example explained

a = 1 4 9, b = 2 4 10 11: take the smaller of the two "heads" — 1, 2, 4, 4, 9 — and when `a` runs out, copy
the rest of `b`: 10, 11.

## Edge cases

One log is empty; every timestamp of one log is smaller than those of the other; equal timestamps.
