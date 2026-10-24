## Direction

Transposing needs the whole matrix: the first line of the answer depends on the last line of the input.

## Key idea

`int (*m)[n] = malloc(n * sizeof *m);` — `*m` has type `int[n]`, so `sizeof *m` is the size of one row.

## Near solution

Read `m[i][j]`, print `m[i][j]` in a `for (int j …) for (int i …)` loop. A local `int m[n][n]` of 500 × 500 would take a megabyte of stack — do not do that.
