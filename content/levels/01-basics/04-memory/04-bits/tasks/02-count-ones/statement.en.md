---
title: "Counting one bits"
---

Write `int count_ones(uint32_t x)` — the number of one bits in a number (0 ≤ x ≤ 4294967295). Time: O(log x),
proportional to the number of binary digits.

A hidden program reads the count and the numbers, and prints the result for each.

```
3
0
7
1024
```

Answer:

```
0
3
1
```

```c
int count_ones(uint32_t x);
```
