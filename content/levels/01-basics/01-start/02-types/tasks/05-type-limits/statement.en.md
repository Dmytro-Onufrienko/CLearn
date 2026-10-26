---
title: "Type limits"
---

## What to do

Before choosing a type for a protocol field you need to know which values it holds. Print the smallest and the largest
value of five types from `<stdint.h>`.

`<stdint.h>` has ready constants for this: `INT8_MIN`, `INT8_MAX`, `UINT8_MAX`, `INT16_MIN`, `INT16_MAX`,
`UINT16_MAX`, `INT32_MIN`, `INT32_MAX`. The smallest value of an unsigned type is always 0.

## Input

There is no input: the program reads nothing.

## Output

Exactly 5 lines in this order: `int8_t`, `uint8_t`, `int16_t`, `uint16_t`, `int32_t`. Each line is the type name, a
space, the smallest value, a space, the largest value. For example, the first line is `int8_t -128 127`.

## Example explained

8 bits give 2⁸ = 256 different values. An unsigned type uses them for 0…255 (so the maximum is 255, not 256), a signed
one for −128…127.
