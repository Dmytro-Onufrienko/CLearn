---
title: "A register with fields"
---

A 32-bit timer control register:

| Bits | Field |
|---|---|
| 0 | `enable` |
| 1–3 | `mode` |
| 4–11 | `prescaler` |
| 12–31 | reserved |

In `reg.h` define the type `ControlReg` — a union with a `uint32_t raw` field and an **anonymous** structure with the
bit-fields `enable`, `mode`, `prescaler`, so that both `r.raw` and `r.mode` work.

A hidden program runs commands: `R hex` writes a word into `raw` and prints the fields; `W e m p` writes the fields
into a zeroed register and prints `raw` (8 hex digits).

```
2
R 0000035b
W 1 5 53
```

Answer:

```
enable=1 mode=5 prescaler=53
0000035b
```
