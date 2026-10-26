---
title: "A register with fields"
---

## What to do

A 32-bit timer control register:

| Bits | Field |
|---|---|
| 0 | `enable` |
| 1–3 | `mode` |
| 4–11 | `prescaler` |
| 12–31 | reserved |

In `reg.h` define the type `ControlReg` — a union with a field `uint32_t raw` and an **anonymous** struct with the bit
fields `enable`, `mode`, `prescaler`, so that both `r.raw` and `r.mode` work.

## What is given

A hidden program includes `reg.h` and runs commands: `R` writes a word into `raw` and prints the fields, `W` writes the
fields into a zeroed register and prints `raw`. You do not need to read anything from the keyboard.

## Input

The first line is the number of commands q (1 ≤ q ≤ 100). Then q lines: `R hex` (a word of 8 hex digits) or `W e m p`
(`e` is 0 or 1, `m` from 0 to 7, `p` from 0 to 255).

## Output

For `R`, a line `enable=<e> mode=<m> prescaler=<p>`; for `W`, the value of `raw` as 8 hex digits.

## Example explained

`0x35b` is `0011 0101 1011` in binary: bit 0 is 1, bits 1–3 are `101` = 5, bits 4–11 are `0x35` = 53. The command
`W 1 5 53` puts the same fields back into `0000035b`.

## Edge cases

All bits of the word set (the reserved bits must not get into the fields), the largest field values, a field with a
single bit set at the boundary.
