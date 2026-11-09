---
title: "Rotate in place"
---

## What to do

A buffer of the last n readings must be rotated right by k positions: the last k elements become the first.
RAM is scarce on a microcontroller, so there is no second array — only a few variables.

## What is given

```c
void rotate_right(int a[], int n, int k);
```

Change the array `a` in place. The hidden program reads the input, calls your function and prints the result. Write only the function.

## Input

1 ≤ n ≤ 100 000, 0 ≤ k ≤ 10⁹. The program reads n, k and n numbers.

## Output

The array after the rotation, numbers separated by spaces.

## Example explained

1 2 3 4 5 with k = 2 becomes 4 5 1 2 3. With k = 7 the same, because 7 = 5 + 2: rotating by n changes
nothing.

## Edge cases

k = 0, k = n, k much larger than n; n = 1.
