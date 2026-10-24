---
title: "Protection against replay"
---

Every command carries a number (a counter). Packets may arrive out of order, but no number may be accepted twice. The
header `replay.h` (do not change it) describes a 64-number window. Implement `bool replay_accept(Replay *r, uint32_t
seq)`:

- the first number is always accepted;
- a number greater than `highest`: shift the window by the difference (a difference ≥ 64 clears the window), set bit 0,
  update `highest`, accept;
- otherwise `offset = highest − seq`: if `offset ≥ 64` (too old) or bit `offset` is already set (a replay) — reject;
  otherwise set the bit and accept.

```
6
1 3 2 3 70 7
```

Answer:

```
1 ok
3 ok
2 ok
3 reject
70 ok
7 ok
```
