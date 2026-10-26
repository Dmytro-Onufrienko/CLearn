---
title: "A calibration matrix"
---

## What to do

Read a sensor calibration matrix and print it **transposed**: row i of the result is column i of the input. Keep the
matrix in memory from `malloc` through a pointer to a variable length array `int (*m)[n]`, so that you can write
`m[i][j]`.

## Input

The first line is an integer n (1 ≤ n ≤ 500). Then n lines of n integers separated by spaces, each from −1000 to 1000.

## Output

n lines of n numbers separated by spaces — the transposed matrix.

## Example explained

The first column of the input is 1 and 3, it becomes the first row `1 3`; the second column is 2 and 4.

## Edge cases

A 1 × 1 matrix, negative values, a non-symmetric 3 × 3 matrix (printing it without transposing gives a different
answer).
