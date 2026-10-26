---
title: "Print any type"
---

## What to do

In `print.h` define a macro `PRINT(x)` that prints a value and a newline, choosing the format by the type of `x`:

| Type | Output |
|---|---|
| `int` | `-5` |
| `unsigned` | `7` |
| `long long` | `9000000000` |
| `double` | three decimals: `3.142` |
| `char *`, `const char *` | in quotes: `"Sokil"` |
| `bool` | `true` or `false` |

`print.h` must include everything it needs itself (`<stdio.h>`, `<stdbool.h>`).

## What is given

A hidden program reads one value of each type and calls `PRINT` for variables of type `int`, `unsigned`, `long long`,
`double`, `const char *`, an array `char[32]` and `bool` — in this order. You do not need to read anything from the
keyboard.

## Input

One line: an `int`, an `unsigned`, a `long long`, a `double`, a word without spaces (up to 31 characters) and 0 or 1
for the `bool`.

## Output

Seven lines — the result of the seven `PRINT` calls.

## Example explained

3.14159 with three decimals is `3.142`; the word is printed twice (through `const char *` and through the `char` array,
which converts to `char *`), 1 is `true`.

## Edge cases

Zeros, the largest `unsigned`, a negative `long long`, a `double` that rounds to `-0.001`, `false`.
