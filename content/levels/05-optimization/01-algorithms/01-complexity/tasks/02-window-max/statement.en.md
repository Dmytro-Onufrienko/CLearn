---
title: "Sliding maximum"
---

Write

```c
void window_max(const int32_t *a, size_t n, size_t k, int32_t *out);
```

that writes into `out[i]` the maximum of the window `a[i] … a[i+k−1]` for each i from 0 to n−k (1 ≤ k ≤ n ≤ 10⁶).
Complexity: O(n) regardless of k; recomputing every window is O(n·k).

A hidden program prints the first 10 maxima and the sum of all of them.

```
6 3
1 3 -1 -3 5 3
```

Answer:

```
3 3 5 5
sum 16
```
