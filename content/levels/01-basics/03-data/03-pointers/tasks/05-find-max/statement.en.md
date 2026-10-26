---
title: "Pointer to the maximum"
---

## What to do

To change the largest reading right inside the array later (for example, to clip an outlier), knowing its value is not
enough — you need its address. Write a function that returns a pointer to the first largest element of the array.

## What is given

```c
int *find_max(int *a, int n);
```

The hidden program reads the array, calls `find_max` and, through the returned pointer, prints the element's index
(`p - a`) and its value. You do not need to read anything from the keyboard — write only the function.

## Input

The function receives an array `a` of n integers (1 ≤ n ≤ 100 000), each from −1000 to 1000. The hidden program reads n
from the first line and the numbers from the second.

## Output

The function returns a pointer to the largest element inside the array `a`; if there are several, to the first of them.
The program prints its index and value separated by a space.

## Example explained

The array is `4 9 2 9 1 7`: the largest value 9 is at positions 1 and 3. The first is position 1, so `1 9` is printed.

## Edge cases

The hidden tests include a single element, all elements negative, and the maximum as the first and as the last element.
