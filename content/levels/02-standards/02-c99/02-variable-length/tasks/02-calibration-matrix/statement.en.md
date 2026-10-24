---
title: "A calibration matrix"
---

A sensor calibration matrix is n × n (1 ≤ n ≤ 500), values are integers from −1000 to 1000. Read it and print it
**transposed**: row i of the result is column i of the input, numbers separated by spaces.

Keep the matrix in memory from `malloc` through a pointer to a variable length array `int (*m)[n]`, so that you can
write `m[i][j]`.

```
2
1 2
3 4
```

Answer:

```
1 3
2 4
```
