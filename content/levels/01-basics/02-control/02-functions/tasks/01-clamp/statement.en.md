---
title: "Clamping"
---

Write `int clamp(int x, int lo, int hi)` that returns `x` limited to `[lo, hi]`: `lo` if `x < lo`, `hi` if `x > hi`,
otherwise `x`. It is guaranteed that `lo ≤ hi`.

A hidden program does the input and output: it reads the number of queries and triples `x lo hi`, and prints the
result for each.

```c
int clamp(int x, int lo, int hi);
```
