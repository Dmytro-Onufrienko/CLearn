---
title: "The k largest"
---

Write

```c
void top_k(const int32_t *a, size_t n, size_t k, int32_t *out);
```

that writes into `out` the k largest values of the array **in descending order** (1 ≤ k ≤ 64, k ≤ n ≤ 10⁶; equal
values count separately). Do not sort the whole array: complexity O(n log k), memory O(k).

```
6 3
5 1 9 7 9 2
```

Answer: `9 9 7`.
