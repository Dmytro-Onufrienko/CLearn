---
title: "What the standard offers"
---

## What to do

Before using a new language feature, a library checks whether the standard it is built with has it. Write a function
that tells, from a value of `__STDC_VERSION__` and a feature name, whether the feature is available.

| Name | Since | `__STDC_VERSION__` |
|---|---|---|
| `line-comments`, `stdint`, `designated-init` | C99 | `199901` |
| `static-assert`, `generic`, `alignas` | C11 | `201112` |
| `constexpr`, `typeof`, `binary-literals`, `nullptr` | C23 | `202311` |

A feature is available if the version is not less than the one where it appeared. Version 0 means C89.

## What is given

```c
int has_feature(long version, const char *feature);
```

The function returns 1 if the feature is available, 0 if not, and −1 for a name missing from the table. A hidden
program calls it for each query and prints the answer. You do not need to read anything from the keyboard.

## Input

The first line is the number of queries q (1 ≤ q ≤ 100). Then q lines: an integer `version` (0 or a value of
`__STDC_VERSION__`, up to 10⁹) and a feature name — a word of up to 31 characters.

## Output

For each query, `yes`, `no` or `unknown` (the name is not in the table).

## Example explained

`stdint.h` appeared in C99, and version `199901` is exactly C99: `yes`. `constexpr` needs C23, and `201112` is C11:
`no`.

## Edge cases

A version exactly at the boundary (the comparison must be "not less"), C89 (0), C95 (`199409`), values between
standards, an unknown name.
