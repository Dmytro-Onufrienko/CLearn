---
title: "Writing a register field"
---

## What to do

To change a clock divider, a new field value is written into a configuration register without touching the other
bits. Write a function `set_field` that returns the register `reg` in which the field `width` bits wide starting at
bit `shift` is replaced with `value`. If `value` does not fit into the field, take only its lowest `width` bits.

## What is given

```c
#include <stdint.h>

uint32_t set_field(uint32_t reg, int shift, int width, uint32_t value);
```

A hidden program reads requests, calls your function and prints the result. You do not read anything from the
keyboard.

## Input

The hidden program reads the first line — the number of requests q (1 ≤ q ≤ 100), then q lines: the register in
hexadecimal (up to 8 digits), shift, width (1 ≤ width ≤ 16, 0 ≤ shift ≤ 32 − width) and a decimal value from 0 to
10⁶.

## Output

For every request — the new register as eight hexadecimal digits (`%08x`).

## Example explained

The register is `0xff`, the field is bits 4–5, the new value is 1. First the field is cleared: `0xff` without bits 4
and 5 is `0xcf`. Then 1 shifted by 4, that is `0x10`, is written in: the result is `000000df`.

## Edge cases

Old set bits in the field (without clearing they would stay), a value larger than the field (300 in an 8-bit field
becomes 44), a field in the top bits.
