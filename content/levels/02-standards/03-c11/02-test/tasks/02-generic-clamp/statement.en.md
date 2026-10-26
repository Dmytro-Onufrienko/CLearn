---
title: "Clamp any type"
---

## What to do

Commands to servos, throttle and angles have to be limited to a range, and their types differ. In `clamp.h` define a
macro `CLAMP(x, lo, hi)` that returns `x` limited to [lo, hi] and:

- works for `int`, `unsigned`, `long long` and `double`;
- returns a value of **the same type** as `x` (`lo` and `hi` are converted to it);
- evaluates each argument exactly once — `CLAMP(buf[i++], 0, 100)` must increase `i` by 1 only.

## What is given

A hidden program includes `clamp.h` and for each query calls `CLAMP(v[k++], lo, hi)` with variables of the requested
type, then prints the type of the result (via `_Generic`), the result itself and how many times the first argument was
evaluated. You do not need to read anything from the keyboard.

## Input

The first line is the number of queries q (1 ≤ q ≤ 100). Then q lines `<type> x lo hi`, where the type is `i` (`int`),
`u` (`unsigned`), `l` (`long long`) or `d` (`double`), and the numbers fit that type; lo ≤ hi.

## Output

For each query, `<result type> <result> evals=<times x was evaluated>`; a `double` with three decimals.

## Example explained

150 is above the upper bound 100 — the result is 100, type `int`, the argument evaluated once. 4,000,000,000 does not
fit an `int`, but it is an `unsigned`, and the comparisons must be unsigned too: the result is 100.

## Edge cases

Values within the range, on the bounds and below the lower one; `long long` beyond the range of `int`; fractional
`double`s; negative bounds. A plain macro with `?:` evaluates `x` several times, and picking a function by type with
`_Generic` evaluates it once.
