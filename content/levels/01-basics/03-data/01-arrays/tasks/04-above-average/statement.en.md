---
title: "Above average"
---

## What to do

Among vibration readings we need to find the suspiciously large ones. Count how many readings are strictly greater than
the arithmetic mean of all readings.

## What is given

```c
int count_above_average(const int a[], int n);
```

The hidden program reads the readings into an array, calls the function and prints the result. You do not need to read
anything from the keyboard — write only the function. The array must not be changed (`const`).

## Input

The function receives an array `a` of n integers (1 ≤ n ≤ 100 000), each from −1000 to 1000. The hidden program reads n
from the first line and the numbers from the second.

## Output

The function returns the number of elements strictly greater than the mean (sum / n, with the fractional part). The
program prints that number.

## Example explained

The readings are 3, 5, 6, 8: the sum is 22, the mean is 22 / 4 = 5.5. Greater than 5.5 are 6 and 8, the answer is `2`.
The mean here is a fraction, so it must not be computed with integer division: on negative numbers that gives a wrong
answer.

## Edge cases

The hidden tests include all readings equal (answer 0), a single reading and negative readings with a fractional mean.
