---
title: "Merging two logs"
---

## What to do

Two sensors keep separate logs of event times, each already sorted in ascending order. Write a function `merge_logs`
that allocates a new array of `na + nb` elements and merges both logs into it so that the result is sorted too.

## What is given

```c
int *merge_logs(const int *a, int na, const int *b, int nb);
```

If both logs are empty, return `NULL`. A hidden program calls the function, prints the new array and frees it with
`free`. You do not read anything from the keyboard.

## Input

The hidden program reads na (0 ≤ na ≤ 10⁶), a line of na numbers, then nb (0 ≤ nb ≤ 10⁶) and a line of nb numbers.
The numbers are from 0 to 10⁹, each log is sorted in non-decreasing order.

## Output

One line: all na + nb numbers in non-decreasing order separated by spaces.

## Example explained

The logs are `1 4 9` and `2 3 10`. Each time we take the smaller of the two current numbers: 1, then 2 and 3 from the
second log, 4 and 9 from the first, and finally 10.

## Edge cases

One of the logs is empty, both are empty, equal times in both logs. The array must hold `(na + nb) * sizeof(int)`
bytes: the check notices a write past the block.
