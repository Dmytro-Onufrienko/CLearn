---
title: "Valid readings only"
---

## What to do

From an array of readings, pick the ones between lo and hi inclusive and return them as a separate array of exactly
the needed size. Write a function `keep_in_range` that allocates a new array, copies the valid values into it in the
same order, writes their count into `*count` and returns a pointer to the new array.

## What is given

```c
int *keep_in_range(const int *a, int n, int lo, int hi, int *count);
```

If no value fits, return `NULL` and write 0 into `*count`. A hidden program calls the function, overwrites the
original array with zeros, prints the result and frees the new array with `free`. You do not read anything from the
keyboard.

## Input

The hidden program reads the first line — n, lo and hi (0 ≤ n ≤ 10⁶, −1000 ≤ lo ≤ hi ≤ 1000), and the second — n
integers from −1000 to 1000.

## Output

The first line is the number of values kept, the second the values themselves separated by spaces (empty if there are
none). If the function returned the original array instead of a new one, `not a copy` is printed.

## Example explained

The bounds are 0 to 100. Of `-5 20 150 100 0 7`, the values 20, 100, 0 and 7 fit: the bounds are included, so 0 and
100 count too. There are 4 values.

## Edge cases

No value fits, n = 0, values exactly at the bounds, lo equal to hi. The new array must hold `count * sizeof(int)`
bytes: the check notices a write past the block.
