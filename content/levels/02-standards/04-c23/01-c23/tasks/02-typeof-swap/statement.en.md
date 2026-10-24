---
title: "Swapping any type"
---

In `swap.h` define the macro `SWAP(a, b)` that exchanges the values of two variables of **any** matching type: `int`,
`double`, pointers, structures. The macro must work as one statement, including in `if (…) SWAP(u, v); else …`. The
standard in this task is fixed: C23.

A hidden program swaps pairs of different types and prints the result.

```
3 4 1.5 -2.25 alpha beta 1
```

Answer:

```
4 3
-2.25 1.50
beta alpha
3 4 1 2
```
