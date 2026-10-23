---
title: "Minimum and maximum in one call"
---

Write `void min_max(const int *a, int n, int *lo, int *hi)` that in one pass writes the smallest element into `*lo`
and the largest into `*hi` (1 ≤ n ≤ 10⁶, elements from −10⁹ to 10⁹).

A hidden program reads n and the elements, calls the function and prints `lo hi`.

```
4
3 -7 12 0
```

Answer: `-7 12`.

```c
void min_max(const int *a, int n, int *lo, int *hi);
```
