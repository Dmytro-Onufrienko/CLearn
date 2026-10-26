---
title: "Reversing a buffer"
---

## What to do

Reverse a buffer of readings in place — without a second array.

## What is given

```c
void reverse(int *a, int n);
```

A hidden program reads the array, calls `reverse` and prints what it now contains. You do not read anything from the
keyboard.

## Input

The function gets an array `a` of n integers (1 ≤ n ≤ 1 000 000). The hidden program reads n on the first line and n
numbers separated by spaces on the second.

## Output

The function returns nothing; it changes the array: the first element becomes the last and vice versa. The program
prints the elements separated by spaces.

## Example explained

1 2 3 4 5: 1 and 5 swap places, then 2 and 4, 3 stays in the middle. The result is `5 4 3 2 1`.

## Edge cases

The hidden tests include one element and two elements. If you swap all n pairs instead of half, the array returns to its
original order.
