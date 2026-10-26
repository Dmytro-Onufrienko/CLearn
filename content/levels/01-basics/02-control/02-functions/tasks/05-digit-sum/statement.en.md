---
title: "Digit sum"
---

## What to do

A simple receiver checks a packet number by the sum of its decimal digits. Write a function that returns the digit sum
of a non-negative number.

## What is given

```c
int digit_sum(int x);
```

The hidden program reads the queries, calls `digit_sum` for each and prints the result. You do not need to read anything
from the keyboard — write only the function.

## Input

The function receives an integer x (0 ≤ x ≤ 2 000 000 000). The hidden program reads the number of queries q
(1 ≤ q ≤ 100 000), then q numbers, one per line.

## Output

The function returns the sum of the decimal digits of x. The program prints every result on its own line.

## Example explained

For 1905: 1 + 9 + 0 + 5 = 15. For 7 the sum is just 7. For 0 it is 0.

## Edge cases

The hidden tests include one-digit numbers, numbers with zeros inside and at the end, and 1 999 999 999.
