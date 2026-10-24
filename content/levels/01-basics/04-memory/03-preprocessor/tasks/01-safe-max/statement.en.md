---
title: "A safe MAX"
---

In the header `max.h` define the macro `MAX(a, b)` — the larger of two values — so that it gives the right result in
any expression: `MAX(a, b) * 2`, `10 - MAX(a, b)`, `MAX(a & 1, b & 1)`, `-MAX(a, b)`.

A hidden program prints exactly these four expressions for each pair `a b`.

```
1
3 7
```

Answer: `14 3 1 -7`.
