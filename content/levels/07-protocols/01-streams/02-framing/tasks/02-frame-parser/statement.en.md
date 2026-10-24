---
title: "A protocol state machine"
---

A frame: `0xAA`, a length L (1…16), L data bytes, a sum — the low byte of the sum of **L and all the data bytes**. The
header `proto.h` (do not change it) describes the parser state and `bool parser_feed(Parser *p, uint8_t b)`, which
handles one byte and returns `true` when a valid frame is assembled (the data in `p->data`, the length in `p->len`).

States and transitions:

| State | Byte | Action |
|---|---|---|
| `WAIT_SYNC` | `0xAA` | → `WAIT_LEN` (other bytes are skipped) |
| `WAIT_LEN` | 1…16 | remember L, sum = L → `WAIT_DATA` |
| `WAIT_LEN` | other | `errors++`; if it is `0xAA` stay in `WAIT_LEN`, otherwise → `WAIT_SYNC` |
| `WAIT_DATA` | any | add to the data and the sum; after L bytes → `WAIT_SUM` |
| `WAIT_SUM` | = sum | the frame is ready → `WAIT_SYNC` |
| `WAIT_SUM` | ≠ sum | `errors++` → `WAIT_SYNC` |

A hidden program prints the frames and the number of errors.

```
7
13 aa 02 10 20 32 aa
```

Answer:

```
frame: 10 20
errors 0
```
