---
title: "Packing signals"
---

A drone status frame is 8 bytes, signals in **Intel** order (bit i lies in byte i/8 at position i % 8):

| Signal | Bits | Values |
|---|---|---|
| `speed` | 0–11 | 0…4095 (dm/s) |
| `altitude` | 12–24 | signed 13-bit, −4096…4095 (m) |
| `mode` | 25–27 | 0…7 |
| `armed` | 28 | 0/1 |
| — | 29–63 | zeros |

Write `void pack_status(uint8_t data[8], uint16_t speed, int16_t altitude, uint8_t mode, bool armed)`. The values are
guaranteed to be in range.

```
1
100 -1 3 1
```

Answer: `64 f0 ff 17 00 00 00 00`
