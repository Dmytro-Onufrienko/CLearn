---
title: "A register field"
---

## What to do

A GPS receiver's status register is a 32-bit word in which several adjacent bits form a field: for example, the fix
type takes bits 4–6. Write a function `get_field` that returns the value of a field `width` bits wide that starts at
bit `shift`.

## What is given

```c
#include <stdint.h>

unsigned get_field(uint32_t reg, int shift, int width);
```

A hidden program reads requests, calls your function and prints the result as a decimal number. You do not read
anything from the keyboard.

## Input

The hidden program reads the first line — the number of requests q (1 ≤ q ≤ 100), then q lines: the register value in
hexadecimal (up to 8 digits), shift and width (1 ≤ width ≤ 16, 0 ≤ shift ≤ 32 − width).

## Output

For every request — the field's value.

## Example explained

The register `0x50` is binary `0101 0000`. The field from bit 4, 3 bits wide: shifting right by 4 gives `101`, and the
three-bit mask `111` drops nothing — the value is 5.

## Edge cases

A field in the lowest bits (shift = 0), the top bit (shift = 31, width = 1), set neighbouring bits outside the field
that the mask must drop.
