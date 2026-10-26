---
title: "Masks in binary"
---

## What to do

The status byte of a flight controller:

| Bits | Field |
|---|---|
| 0 | `armed` |
| 3 | `gps_fix` |
| 4–6 | `mode` (0–7) |
| others | 0 |

Write a function that builds this byte. Describe the masks as `constexpr` constants with binary literals and digit
separators, for example `0b0111'0000` — that way they are easy to check against the register table. The standard in
this task is fixed: C23.

## What is given

```c
uint8_t pack_status(bool armed, bool gps_fix, unsigned mode);
```

A hidden program calls the function for each line and prints the result. You do not need to read anything from the
keyboard.

## Input

The first line is the number of queries q (1 ≤ q ≤ 100). Then q lines `armed gps_fix mode`: two flags 0 or 1 and an
integer `mode` from 0 to 15 — only its low 3 bits go into the field.

## Output

For each query, the status byte as two hex digits.

## Example explained

`1 1 5`: bit 0 is 1, bit 3 is 1, mode 5 = `101` in bits 4–6: `0b0101'1001` = `0x59`.

## Edge cases

All zeros, mode 7, a mode larger than 7 (the extra bits are dropped by the mask and do not touch bit 7).
