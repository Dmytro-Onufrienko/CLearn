---
title: "Best signal segment"
---

## What to do

A receiver recorded signal level changes between neighbouring readings (they can be negative). Find the run of
consecutive readings with the largest sum of changes — where the link improved the most. In one pass.

## What is given

```c
long long best_segment(const int a[], int n);
```

The segment is non-empty. The hidden program reads the input, calls your function and prints the result. Write only the function.

## Input

1 ≤ n ≤ 100 000, −10⁹ ≤ a[i] ≤ 10⁹. The program reads n and n numbers.

## Output

The largest sum of a non-empty segment `a[l] + … + a[r]`.

## Example explained

a = −2 1 −3 4 −1 2 1 −5 4: the best segment is 4 −1 2 1, sum 6.

## Edge cases

All numbers negative (the answer is the largest of them, not 0); one element; sums up to 10¹⁴.
