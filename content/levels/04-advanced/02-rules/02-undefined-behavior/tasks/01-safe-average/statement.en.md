---
title: "An average without overflow"
---

Write `int average(int a, int b)` — the average of two `int`s rounded **towards zero** (like `(a + b) / 2` in exact
arithmetic), for **any** values, including `INT_MAX` and `INT_MIN`. The expression `(a + b) / 2` overflows — and that
is undefined behaviour.

```
3
3 6
-7 2
2147483647 2147483647
```

Answer:

```
4
-2
2147483647
```
