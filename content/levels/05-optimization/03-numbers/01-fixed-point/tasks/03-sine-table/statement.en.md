---
title: "A sine table"
---

An angle is a `uint16_t`: 65536 units per full circle (16384 = 90°). The header `sine.h` (do not change it) provides a
quarter-period table: `SIN_TABLE[i] = round(32767 · sin(i · 90° / 64))`, i = 0…64, and declares

```c
int16_t sin_q15(uint16_t angle);
```

Compute the sine in Q15 **exactly by the rule**:

- `q = angle >> 14` (the quarter), `p = angle & 0x3FFF`; in an odd quarter mirror it: `p = 0x4000 − p`;
- `i = p >> 8`, `f = p & 0xFF`; if `i == 64`, `v = SIN_TABLE[64]`, otherwise
  `v = SIN_TABLE[i] + ((SIN_TABLE[i+1] − SIN_TABLE[i]) · f >> 8)`;
- in quarters 2 and 3, `−v`.

```
4
0
16384
4096
49152
```

Answer:

```
0
32767
23170
-32767
```
