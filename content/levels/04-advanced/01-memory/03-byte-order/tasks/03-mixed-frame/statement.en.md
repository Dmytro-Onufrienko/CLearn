---
title: "A mixed-order frame"
---

A sensor frame:

| Bytes | Field | Order |
|---|---|---|
| 0–1 | signature `'C' 'L'` (`43 4c`) | — |
| 2–3 | number of records N | big-endian |
| then N × 6 | a record: `id` (2 bytes) and `value` (`int32_t`, 4 bytes) | `id` big-endian, `value` little-endian |

The header `frame.h` (do not change it):

```c
int parse_frame(const uint8_t *buf, size_t n, void (*record)(uint16_t id, int32_t value));
```

Check the signature (otherwise return −1) and that the frame size is exactly `4 + 6·N` (otherwise −2), then call
`record` for each record in order and return N. Up to 65535 records.

A hidden program prints the result, the first 8 records and the sum of the values.

```
10
43 4c 00 01 01 02 9c ff ff ff
```

Answer:

```
1
258 -100
sum -100
```
