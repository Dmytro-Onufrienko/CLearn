---
title: "Column sums"
---

A `rows × cols` matrix (up to 1000 × 1000) is laid out **by rows**: element `(i, j)` is `m[i * cols + j]`. Write

```c
void column_sums(const int32_t *m, size_t rows, size_t cols, int64_t *sums);
```

that writes the sum of column j into `sums[j]`. Read the matrix in **one sequential pass** — row by row — adding each
element to its column's sum. Values are up to 10⁹ in absolute value.

A hidden program prints the first 8 sums.

```
2 3
1 2 3
4 5 6
```

Answer: `5 7 9`.
