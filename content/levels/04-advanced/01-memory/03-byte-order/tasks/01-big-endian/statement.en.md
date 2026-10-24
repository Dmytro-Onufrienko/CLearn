---
title: "Big-endian fields"
---

Write functions that read unsigned **big-endian** fields (high byte first) from any address:

```c
uint16_t be16(const uint8_t *p);
uint32_t be32(const uint8_t *p);
```

The result must not depend on the platform's byte order.

A hidden program reads a buffer and queries `bits offset`.

```
6
12 34 56 78 9a bc
3
16 0
32 1
16 4
```

Answer:

```
1234
3456789a
9abc
```
