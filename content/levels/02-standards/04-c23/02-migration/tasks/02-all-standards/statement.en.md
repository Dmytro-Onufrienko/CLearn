---
title: "One library — all standards"
---

## What to do

Write a header `compat.h` with which the library code builds under **C99, C11, C17 and C23** (the switch in the
editor — check each):

- `bool`, `true`, `false` are available under every standard (C23 has them built in, older ones get them from
  `<stdbool.h>`);
- the macro `STATIC_CHECK(condition, "message")` checks the condition at compile time at file scope: in C23 with
  `static_assert`, in C11 and C17 with `_Static_assert`, and in C99, which has neither, with an array of negative size
  that does not compile when the condition is false.

## What is given

A hidden program includes `compat.h`, uses `STATIC_CHECK` twice at file scope (the sizes of `uint16_t` and `uint32_t`)
and a function returning `bool` that checks whether a reading is within 0…100. You do not need to read anything from
the keyboard.

## Input

The first line is the number of readings n (1 ≤ n ≤ 100). The second is n integers separated by spaces.

## Output

For each reading, a line `ok` if it is within 0…100 inclusive, otherwise `bad`.

## Example explained

10 is within the range (`ok`), −5 is not (`bad`).

## Edge cases

The bounds 0 and 100, the value 101. A header that works only with C23 does not build with the default standard (C99).
