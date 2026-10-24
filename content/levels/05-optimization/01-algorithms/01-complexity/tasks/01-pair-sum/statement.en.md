---
title: "A pair with a given sum"
---

Write

```c
bool has_pair(int32_t *a, size_t n, int64_t target);
```

— whether there are two **different** elements (by position) whose sum is `target`. Values range from −10⁹ to 10⁹, n up
to 10⁶. The array may be modified (sorted, for example). Complexity: O(n log n) time and O(1) extra memory: trying
every pair is O(n²).

```
4 10
3 8 5 2
```

Answer: `yes` (8 + 2). For `2 6` and the array `3 1` — `no`: one element cannot be taken twice.
