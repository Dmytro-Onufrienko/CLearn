---
title: "Moving average"
---

A sensor produced n readings. A moving average of length k is the average of k consecutive readings. Find the largest
moving average.

Write `long long best_window(const int *a, int n, int k)` that returns the largest **sum** of k adjacent elements
(1 ≤ k ≤ n ≤ 10⁶, readings from −1000 to 1000). A hidden program reads `n k` and the readings, calls the function and
prints the sum divided by k with two decimals.

```
5 2
1 3 -2 6 4
```

Windows: 4, 1, 4, 10 — the answer is `5.00`.

```c
long long best_window(const int *a, int n, int k);
```
