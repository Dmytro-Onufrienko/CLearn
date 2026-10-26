---
title: "Binary samples"
---

## What to do

ADC samples are stored in a binary file: each 16-bit value takes exactly 2 bytes, with no spaces or line breaks. Write
a function `save_samples` that writes n values into the file `path` in binary mode. Return 0, or −1 if the file did
not open or not everything was written.

## What is given

```c
#include <stdint.h>

int save_samples(const char *path, const int16_t *a, int n);
```

A hidden program calls the function and prints its result. If it is 0, the program reads the file with `fread` 2 bytes
at a time and prints the first value, the file size in bytes and the sum of the values. You do not read anything from
the keyboard.

## Input

The hidden program reads the first line — the path and n (0 ≤ n ≤ 10⁶), and the second — n integers from −32 768 to
32 767. The path may lead into a folder that does not exist.

## Output

A line with the function's result. If it is 0 — the line `first value` (when the file is not empty) and the line
`size bytes, sum total`.

## Example explained

Three values of 2 bytes each make a 6-byte file. The first value is 1000, the sum is 1000 − 1 + 300 = 1299.

## Edge cases

n = 0 (an empty file, 0 bytes), negative values, a path into a missing folder. Writing text with `fprintf`, or
`fwrite` with size 1 instead of `sizeof a[0]`, gives a file of a different size.
