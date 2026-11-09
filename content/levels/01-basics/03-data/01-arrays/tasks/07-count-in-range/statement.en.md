---
title: "How many readings in range"
---

## What to do

An altitude log is sorted in ascending order. How many times was the drone between x and y meters inclusive?
There are many such queries, so each must take O(log n), not a pass over the whole log.

## What is given

```c
int count_in_range(const int a[], int n, int x, int y);
```

`a` is sorted in non-decreasing order. The function is called once per query. The hidden program reads the input, calls your function and prints the result. Write only the function.

## Input

1 ≤ n ≤ 100 000, 0 ≤ a[i] ≤ 10⁹, 1 ≤ q ≤ 100 000, 0 ≤ x ≤ y ≤ 10⁹. The program reads n, n numbers, q and q
pairs `x y`.

## Output

For each query — the number of i with x ≤ a[i] ≤ y.

## Example explained

a = 10 20 20 30 50: [20, 30] holds three readings (20, 20, 30), [21, 29] none, [0, 100] all five.

## Edge cases

Equal values (repeats at the bounds x and y), a range outside all values, x = y.
