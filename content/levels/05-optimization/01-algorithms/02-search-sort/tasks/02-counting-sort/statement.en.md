---
title: "Counting sort of bytes"
---

Write `void sort_bytes(uint8_t *a, size_t n)` — an in-place ascending sort of a byte array (n up to 10⁶). Complexity:
O(n) and O(1) extra memory (256 counters is a constant). `qsort` gives O(n log n).

A hidden program prints the first 16 bytes and a checksum of the whole array.

```
6
03 01 03 00 02 01
```

Answer:

```
00 01 01 02 03 03
check 000e93c2
```
