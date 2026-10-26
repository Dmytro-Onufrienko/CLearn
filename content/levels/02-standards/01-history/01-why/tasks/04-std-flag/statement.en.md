---
title: "The -std flag"
---

## What to do

A build script needs to know which value of `__STDC_VERSION__` the code sees for a given `-std=` flag. In GCC and Clang
one version has several names: the working name before the standard came out (`c9x`, `c1x`, `c2x`), the year of
publication (`c18` is the same as `c17`), the official ISO name and a variant with GNU extensions. Write a function
that parses such a flag.

| Names after `-std=` | `__STDC_VERSION__` |
|---|---|
| `c89`, `c90`, `gnu89`, `gnu90`, `iso9899:1990` | `0` (macro not defined) |
| `iso9899:199409` | `199409` |
| `c99`, `c9x`, `gnu99`, `gnu9x`, `iso9899:1999` | `199901` |
| `c11`, `c1x`, `gnu11`, `gnu1x`, `iso9899:2011` | `201112` |
| `c17`, `c18`, `gnu17`, `gnu18`, `iso9899:2017`, `iso9899:2018` | `201710` |
| `c23`, `c2x`, `gnu23`, `gnu2x`, `iso9899:2024` | `202311` |

## What is given

```c
long std_version(const char *flag, int *gnu);
```

The function returns the `__STDC_VERSION__` value for the flag and stores 1 in `*gnu` for `gnu…` names and 0 for the
rest. For a string that does not start with `-std=`, or an unknown name, it returns −1. A hidden program calls it for
each flag and prints the result. You do not need to read anything from the keyboard.

## Input

The first line is the number of flags q (1 ≤ q ≤ 100). Then q lines, each with one flag without spaces, up to 63
characters.

## Output

For each flag, `-1` if it is unknown, otherwise a line `<version> gnu` or `<version> iso`.

## Example explained

`-std=c99` is C99 without extensions: `199901 iso`. `-std=gnu17` is C17 with GNU extensions: `201710 gnu`. `-std=c2x`
is the working name of C23: `202311 iso`.

## Edge cases

All aliases from the table, C89 with the value 0 (it must not be confused with an error), flags without `-std=` (`-O2`,
`-pedantic`), unknown names such as `c20` or `gnu`.
