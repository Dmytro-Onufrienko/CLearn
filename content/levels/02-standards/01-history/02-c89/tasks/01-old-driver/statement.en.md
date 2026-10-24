---
title: "An old driver"
---

A sensor driver is written in K&R style: the functions are defined after `main`, without prototypes. A modern compiler
refuses to build it, and an old one did — and `average` returned garbage, because it was called as a function returning
`int`.

Fix the program so that it builds with `-std=c89` and prints the correct mean of n readings (1 ≤ n ≤ 100) with two
decimals.

```
4
10 20 30 40
```

Answer: `25.00`.

The standard in this task is fixed: C89.
