---
title: "Drop what is processed"
---

## What to do

A receiver buffer accumulates samples. After the first k samples are processed, they must be removed and the rest moved
to the start of the buffer, keeping their order. Write a function that does this in place. The memory copied from and
to overlaps — take it into account.

## What is given

```c
size_t drop_front(int16_t *buf, size_t len, size_t k);
```

The function removes the first `k` of `len` samples and returns how many remain; if `k ≥ len`, 0 remain. A hidden
program reads the buffer, calls the function and prints the result. You do not need to read anything from the
keyboard.

## Input

The first line is `len` and `k` (0 ≤ len ≤ 10⁶, 0 ≤ k ≤ 2·10⁶). The second is `len` integers separated by spaces, each
from −1000 to 1000.

## Output

Two lines: the number of remaining samples and their sum; then the first (up to 10) remaining samples separated by
spaces (an empty line if nothing remains).

## Example explained

From `1 2 3 4 5 6` the first 2 are removed: `3 4 5 6` remain, 4 of them, the sum is 18.

## Edge cases

`k = 0` (nothing changes), `k = len` and `k > len`, an empty buffer, k smaller than half of `len` — the copy regions
overlap the most.
