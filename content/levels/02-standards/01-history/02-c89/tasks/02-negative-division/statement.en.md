---
title: "Dividing negatives"
---

In C89 the result of `-7 / 2` depended on the compiler: −3 or −4. Since C99 integer division always drops the
fraction (−3). Computing a sector or map cell number needs something else — rounding **down**: ⌊−7 / 2⌋ = −4.

Write `int floor_div(int a, int b)` — ⌊a / b⌋ for any signs (`b ≠ 0`, the result does not overflow). It must give the
same result under any standard, so do not rely on the rounding direction of `/`.

A hidden program reads the number of pairs and the pairs `a b`, and prints the result for each.

```
2
7 2
-7 2
```

Answer:

```
3
-4
```
