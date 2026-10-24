---
title: "A const-correct API"
---

The header `stats.h` is a module of three `static inline` functions. The starter does not build: a hidden program
passes them a calibration table `static const int32_t[]`, and the API contract requires exact signatures.

Place `const` so that the functions that only read the array take `const int32_t *`, and the one that changes it does
not:

- `sum` — the sum of the elements;
- `count_above` — how many elements are greater than `limit`;
- `scale` — multiplies each element by `k`.

A hidden program prints the sum and the count for the calibration table (`5 −3 12 7`, limit 6), then multiplies its
own data by `k` and prints the sum and the count (limit 15).

```
3 10
1 2 3
```

Answer:

```
21 2
60 2
```
