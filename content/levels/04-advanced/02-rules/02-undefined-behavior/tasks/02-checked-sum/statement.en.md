---
title: "Safe addition"
---

Write

```c
bool sum_checked(const int32_t *a, size_t n, int32_t *out);
```

that adds the elements one by one. If **at any step** the running sum would go outside `int32_t`, return `false` and
do not change `*out`; otherwise write the sum into `*out` and return `true`. Check **before** adding: signed overflow
is already undefined behaviour. Up to 10⁶ elements.

```
3
2147483647 1 -1
```

Answer: `overflow (out -1)` — after the second step the sum would go out of range, even though the final one fits.
