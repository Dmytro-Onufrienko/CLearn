---
title: "Missing packet number"
---

Packets are numbered from 1 to n (1 ≤ n ≤ 10⁶); all but one arrived, in any order. The first line holds n, the second
n − 1 numbers. Write `int missing(const int *a, int n)` that receives the n − 1 received numbers and returns the missing one, without
an extra array. A hidden program reads the data, calls the function and prints the result.

```
5
3 1 5 2
```

Answer: `4`.

```c
int missing(const int *a, int n);
```
