---
title: "Route length"
---

A route is n points on a plane (1 ≤ n ≤ 10⁶), coordinates in metres — integers from −10⁶ to 10⁶. A drone flies from
the first point to the last along straight lines between neighbouring points. Print the route length with two
decimals.

Describe a point with `struct point { int x, y; }` and keep only the previous one.

```
3
0 0
3 4
3 0
```

Answer: `9.00`.
