---
title: "Row and column sums"
---

## What to do

A measurement table has `rows` rows (sensors) and `cols` columns (moments in time), both sizes known only at run time.
Write a function that computes the sum of each row and each column. The matrix parameter is declared as a variable
length array `const int m[rows][cols]`, so inside the function you can write `m[i][j]`.

## What is given

```c
void row_col_sums(int rows, int cols, const int m[rows][cols], long row_sum[rows], long col_sum[cols]);
```

A hidden program reads the table into memory from `malloc` through a pointer `int (*m)[cols]`, calls the function and
prints both arrays of sums. The initial values of `row_sum` and `col_sum` are undefined — fill them completely. You do
not need to read anything from the keyboard.

## Input

The first line is `rows` and `cols` (1 ≤ rows, cols ≤ 500). Then `rows` lines of `cols` integers separated by spaces,
each from −1000 to 1000.

## Output

Two lines: the row sums separated by spaces and the column sums separated by spaces.

## Example explained

A 2 × 3 table: the rows `1 2 3` and `4 5 6` give the sums 6 and 15; the columns are 1 + 4 = 5, 2 + 5 = 7, 3 + 6 = 9.

## Edge cases

Non-square tables (one row, one column, more rows than columns) — they reveal mixing up `rows` and `cols`; negative
values.
