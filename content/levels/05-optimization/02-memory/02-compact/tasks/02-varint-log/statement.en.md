---
title: "A compact log"
---

The log's timestamps (milliseconds, `uint32_t`) never decrease. The header `timelog.h` (do not change it):

```c
size_t encode_times(const uint32_t *t, size_t n, uint8_t *out);
size_t decode_times(const uint8_t *in, size_t len, uint32_t *t);
```

`encode_times` writes the first timestamp and then the **differences** between neighbours, each number in **varint**
format (LEB128): 7 bits at a time from low to high, with bit `0x80` set in every byte except the last. It returns the
number of bytes (the buffer has room for 5n bytes). `decode_times` restores the timestamps and returns their count.

A hidden program encodes, prints the size and the first 12 bytes, decodes and compares with the original.

```
3
300 305 1000
```

Answer:

```
5 bytes
ac 02 05 b7 05
roundtrip ok
```
