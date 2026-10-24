---
title: "Searching a calibration table"
---

A calibration table has n points `x[0] < x[1] < … < x[n−1]` (2 ≤ n ≤ 10⁶). Interpolation needs the interval the value
falls into. Write

```c
size_t find_interval(const int32_t *x, size_t n, int32_t v);
```

that returns i such that `x[i] ≤ v < x[i+1]`; if `v < x[0]`, 0; if `v ≥ x[n−1]`, `n − 2`. Complexity: O(log n).

A hidden program builds the table `0, 3, 6, …` and asks about several values.

```
5
3
4
6
100
```

(n = 5: the points `0 3 6 9 12`)

Answer:

```
1
2
3
```
