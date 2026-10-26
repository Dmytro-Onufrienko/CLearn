---
title: "Empty parentheses"
---

## What to do

A radio module computes the CRC-8 (polynomial `0x07`, initial value 0) of the bytes of a frame. Its code builds with
`-std=c99` and does not build with `-std=c23`: the function is declared as `crc8_step()` with empty parentheses and
called with two arguments. Fix the starter so that it builds and works the same with C99 and C23 (the switch in the
editor), without changing the computation.

## Input

The first line is the number of bytes n (0 ≤ n ≤ 10⁶). The second is n bytes, each as two hex digits, separated by
spaces.

## Output

One number — the CRC-8 of all bytes, two hex digits.

## Example explained

The CRC-8 of the string `123456789` (bytes `31` … `39`) is the check value of the algorithm with the polynomial
`0x07`: `f4`.

## Edge cases

An empty frame (CRC 0), a single byte, the bytes `00` and `ff`.
