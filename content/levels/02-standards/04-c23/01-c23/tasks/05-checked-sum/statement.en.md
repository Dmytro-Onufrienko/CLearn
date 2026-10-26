---
title: "A sum with an overflow check"
---

## What to do

A battery energy counter accumulates readings in a 32-bit signed register. Signed integer overflow in C is undefined
behaviour, and checks such as `a + b < a` come too late, after the addition. C23 added `<stdckdint.h>` for this:
`ckd_add(&r, a, b)` adds and returns `true` if the result did not fit. Write a function that adds up the readings one
by one and reports an overflow at any step. The standard in this task is fixed: C23.

## What is given

```c
bool sum_checked(const int32_t *v, size_t n, int32_t *out);
```

The function stores the sum in `*out` and returns `true`; if the accumulator overflowed at some step, it returns
`false` and leaves `*out` unchanged. If `out` is `nullptr` (or `v` is `nullptr` with `n > 0`), the function returns
`false`. A hidden program calls it on the readings it read, prints the result, then calls it once more with
`out = nullptr`. You do not need to read anything from the keyboard.

## Input

The first line is the number of readings n (0 ≤ n ≤ 10⁶). The second is n integers separated by spaces, each within
`int32_t`.

## Output

Two lines. The first is `sum <sum>` or `overflow, sum 12345` (12345 is the value the hidden program put in the variable
before the call: on overflow it must not change). The second is `null 0`, the result of the call with `nullptr`.

## Example explained

10 + (−3) + 25 = 32 — no overflow.

## Edge cases

No readings (sum 0), a sum of exactly `INT32_MAX` and one more, overflow downwards, an intermediate overflow that the
next negative reading would "fix" (it is still an overflow of the register).
