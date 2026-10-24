---
title: "Structure layout"
---

The header `layout.h` (do not change it):

```c
typedef struct {
    size_t size, align;   /* align is a power of two */
} Field;

size_t layout(const Field *f, size_t n, size_t *offsets);
```

Lay out n fields (1 ≤ n ≤ 10⁶) the way a C compiler does: each field at the smallest offset after the previous one
that is a multiple of its `align`; the structure size is the end of the last field rounded up to the largest `align`.
Write the offsets into `offsets` and return the size.

A hidden program prints the first 16 offsets and the size.

```
3
1 1
4 4
1 1
```

(`struct { char; int32_t; char; }`)

Answer:

```
0 4 8
size 12
```
