---
title: "Moving average"
---

## What to do

A sensor produced n readings. A moving average of length k is the average of k consecutive readings. Find the largest
moving average: to do that, the function returns the largest **sum** of k adjacent elements.

## What is given

```c
long long best_window(const int *a, int n, int k);
```

A hidden program reads the data into an array, calls `best_window` and divides the result by k itself. You do not read
anything from the keyboard.

## Input

The function gets an array `a` of n integers and the window length k (1 ≤ k ≤ n ≤ 1 000 000), each reading from −1000
to 1000. The hidden program reads the first line `n k` and the second — n readings separated by spaces.

## Output

The function returns the largest sum of k adjacent elements. The program prints that sum divided by k with two digits
after the decimal point.

## Example explained

n = 5, k = 2, readings 1 3 −2 6 4. Window sums: 1 + 3 = 4, 3 − 2 = 1, −2 + 6 = 4, 6 + 4 = 10. The largest is 10, and
10 / 2 = `5.00`.

## Edge cases

The hidden tests include all readings negative (the best sum is below 0) and k = n = 1. Large tests with k = n/4 require
O(n): recomputing every window from scratch is too slow.
