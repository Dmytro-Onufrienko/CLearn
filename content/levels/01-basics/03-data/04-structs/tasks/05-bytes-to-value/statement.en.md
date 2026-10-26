---
title: "Value from bytes"
---

## What to do

The receiver got a 32-bit telemetry value as 4 bytes in the order they had in the sender's memory (little-endian).
Assemble the number from them. Use a `union` with the fields `uint32_t value` and `uint8_t bytes[4]`: write the bytes
into `bytes` and read `value`.

## Input

The first line is an integer q (1 ≤ q ≤ 100 000), the number of values. Then q lines: 4 bytes separated by spaces in
memory order (`bytes[0]` first), each a hexadecimal number from `0` to `ff` without `0x` (read with `%x`).

## Output

For each value, a line with the number in hexadecimal with exactly 8 digits, lowercase, zero-padded (`%08x`).

## Example explained

Bytes `78 56 34 12`: in little-endian the first byte is the lowest, so the number is 0x12345678 and `12345678` is
printed. Bytes `ff 0 0 0` give 0x000000ff — `000000ff`.

## Edge cases

The hidden tests include all bytes zero, all `ff` and bytes above 0x7f in the highest position.
