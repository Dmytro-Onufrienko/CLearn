---
title: "Masks in binary"
---

The status byte of a flight controller:

| Bits | Field |
|---|---|
| 0 | `armed` |
| 3 | `gps_fix` |
| 4–6 | `mode` (0–7) |
| others | 0 |

Write `uint8_t pack_status(bool armed, bool gps_fix, unsigned mode)` that assembles the byte. Describe the masks as
`constexpr` constants with binary literals and separators, such as `0b0111'0000` — that way they are easy to check
against the register table. The standard in this task is fixed: C23.

A hidden program prints the result in hex.

```
2
1 1 5
0 1 2
```

Answer:

```
59
28
```
