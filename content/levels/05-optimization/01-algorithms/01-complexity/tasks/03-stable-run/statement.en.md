---
title: "The longest stable run"
---

A sensor is considered stable on a run if the difference between the largest and the smallest reading on it does not
exceed `d`. Write

```c
size_t longest_stable(const int32_t *a, size_t n, int32_t d);
```

— the length of the longest contiguous run with `max − min ≤ d` (0 ≤ d ≤ 2·10⁹, values from −10⁹ to 10⁹, n up to
10⁶; for n = 0, 0). Complexity: O(n).

```
7 2
5 6 4 8 7 9 7
```

Answer: `4` (`8 7 9 7`).
