---
title: "Limits of any type"
---

## What to do

Saturating code ("do not go past the type's range") needs the smallest and largest value of a variable's type. In
`limits_of.h` define macros `MIN_OF(x)` and `MAX_OF(x)` that use `_Generic` to pick the limit by the type of the
expression `x`. They must support `signed char`, `unsigned char`, `short`, `unsigned short`, `int`, `unsigned`,
`long`, `unsigned long`, `long long`, `unsigned long long`. The fixed-width types map onto different ones on different
platforms: here (wasm32) `int64_t` is `long long`, on 64-bit Linux it is `long`; with all ten branches the macros work
everywhere. Take the constants
from `<limits.h>`; the header must include everything it needs itself.

## What is given

For each query a hidden program declares a variable of the requested type (or takes an expression with it) and prints
`(long long)MIN_OF(…)` and `(unsigned long long)MAX_OF(…)`. You do not need to read anything from the keyboard.

## Input

The first line is the number of queries q (1 ≤ q ≤ 100). Then q lines, each with a name: `int8_t`, `uint8_t`,
`int16_t`, `uint16_t`, `int32_t`, `uint32_t`, `int64_t`, `uint64_t`, and two expressions: `uint8_t+1` (a `uint8_t`
variable plus 1) and `int16_t*2`.

## Output

For each query, a line `<minimum> <maximum>`.

## Example explained

`int8_t` is `signed char`: from −128 to 127. `uint16_t` is `unsigned short`: from 0 to 65535.

## Edge cases

64-bit types, expressions with small types: `u8 + 1` has the type `int` (integer promotion), so its limits are those
of `int`, not of `uint8_t`.
