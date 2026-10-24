---
title: "Status flags"
---

A status word is a `uint32_t`, bits 0…31. Write three functions:

- `uint32_t set_flag(uint32_t status, int bit)` — sets the bit;
- `uint32_t clear_flag(uint32_t status, int bit)` — clears the bit (if it is already 0, nothing changes);
- `int has_flag(uint32_t status, int bit)` — 1 if the bit is set, 0 otherwise.

A hidden program starts with `status = 0` and runs the commands `S n`, `C n`, `T n`. After `S` and `C` it prints the
state in hex (8 digits), after `T` the result of the test.

```
4
S 0
S 3
T 3
C 0
```

Answer:

```
00000001
00000009
1
00000008
```
