---
title: "Reading without alignment"
---

Write two functions for 32-bit **little-endian** fields at **any** address of a buffer:

```c
uint32_t load_le32(const uint8_t *p);
void store_le32(uint8_t *p, uint32_t v);
```

The address may be unaligned (on a Cortex-M0 the cast `*(uint32_t *)p` is a crash), so read and write byte by byte
with shifts — then the result does not depend on the platform's byte order either.

A hidden program reads a buffer and runs the commands `L offset` (print the field) and `S offset value` (write it and
print the buffer).

```
8
00 78 56 34 12 ff ee 00
2
L 1
S 3 cafebabe
```

Answer:

```
12345678
00 78 56 be ba fe ca 00
```
