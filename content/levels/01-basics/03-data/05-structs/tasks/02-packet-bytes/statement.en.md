---
title: "A packet as bytes"
---

## What to do

A telemetry value is sent as a 32-bit unsigned number. Show the order in which its 4 bytes lie in memory. Use a `union`
with the fields `uint32_t value` and `uint8_t bytes[4]`.

## Input

The first line is an integer q (1 ≤ q ≤ 1000), the number of values. Then q lines: a value in hexadecimal without `0x`,
from `0` to `ffffffff` (read with `%x`).

## Output

For each value, a line of its 4 bytes in memory order (`bytes[0]`, `bytes[1]`, …), each as two lowercase hex digits
(`%02x`), separated by spaces.

## Example explained

0x12345678 consists of the bytes 12, 34, 56, 78. Little-endian order puts the lowest byte first, so memory holds
`78 56 34 12`. The value `ff` is 0x000000ff, in memory `ff 00 00 00`.

## Edge cases

The hidden tests include 0 and a value whose bytes are all different and greater than 0x7f.
