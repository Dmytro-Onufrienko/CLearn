---
title: "Code for an old compiler"
---

The certified compiler of an on-board computer supports **C89** only. The program below is written in modern C and does
not build with `-std=c89`. Fix it so that it builds with `-std=c89` and does the same: reads n readings (1 ≤ n ≤ 10⁶,
from −1000 to 1000) and prints the sum of squares.

```
3
1 -2 3
```

Answer: `14`.

The standard in this task is fixed: C89.
