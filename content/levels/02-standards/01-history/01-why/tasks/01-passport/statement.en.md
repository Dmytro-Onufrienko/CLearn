---
title: "Compiler passport"
---

## What to do

A program should know which standard built it. Write a function that returns the name of the standard for a value of
`__STDC_VERSION__`.

## What is given

```c
const char *standard_name(long version);
```

A hidden program calls the function for each value and prints what it returns. You do not need to read anything from
the keyboard.

## Input

The first line is the number of values q (1 ≤ q ≤ 100). Then q lines, each with an integer `version` (from −10⁹ to
10⁹) that is passed to the function.

## Output

For each value, a line with the name:

| `version` | Name |
|---|---|
| `0` (macro not defined) | `C89` |
| `199409` | `C95` |
| `199901` | `C99` |
| `201112` | `C11` |
| `201710` | `C17` |
| `202311` | `C23` |
| anything else | `unknown` |

## Example explained

`199901` is January 1999, that is C99; `201710` is October 2017, C17.

## Edge cases

The value 0 (C89, which has no such macro), C95, values missing from the table (including negative and "almost right"
ones such as `201000`).
