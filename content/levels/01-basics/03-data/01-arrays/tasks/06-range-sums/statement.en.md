---
title: "Energy over segments"
---

## What to do

A current sensor recorded n readings of consumed energy (in microjoules). The operator asks q times: "how much
was consumed from reading l to reading r inclusive?". Answer all queries without walking the segment each time.

## What is given

```c
void range_sums(const int a[], int n, const int l[], const int r[], int q, long long prefix[], long long out[]);
```

`prefix` is a work array of n + 1 elements you may use. Store the answer to query i in `out[i]`. The hidden program reads the input, calls your function and prints the result. Write only the function.

## Input

1 ≤ n, q ≤ 100 000, 0 ≤ a[i] ≤ 10⁹, 0 ≤ l[i] ≤ r[i] < n. The program reads n, then n numbers, then q and q
pairs `l r`.

## Output

q lines — the sums `a[l] + … + a[r]`.

## Example explained

a = 3 1 4 1 5: segment 1..3 is 1 + 4 + 1 = 6, segment 0..4 is 14, segment 2..2 is 4.

## Edge cases

A one-element segment, the whole array. A sum can reach 10¹⁴ — it does not fit in an `int`.
