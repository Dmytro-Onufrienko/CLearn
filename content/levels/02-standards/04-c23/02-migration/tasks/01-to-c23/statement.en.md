---
title: "Migrating to C23"
---

A program from a 2005 library counts how many readings fall into the allowed range [−100, 100]. It builds with
`-std=c99` but not with `-std=c23`. Fix it so that it builds and works the same with **both** standards (the switch in
the editor).

Input: n (1 ≤ n ≤ 10⁶), then n integers. Output: the number of readings in range.

```
5
-150 0 100 101 -100
```

Answer: `3`.
