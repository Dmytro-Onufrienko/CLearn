---
title: "Platform byte order"
---

Write two functions:

- `const char *byte_order(void)` — `"little"` or `"big"`: the platform's byte order determined **at run time** (look
  at which byte of a number lies first in memory);
- `uint32_t swap32(uint32_t v)` — reverse the order of 4 bytes.

A hidden program prints the platform's order and the result of `swap32` for each number.

```
2
12345678
000000ff
```

Answer (the platform in the browser is little-endian):

```
little
78563412
ff000000
```
