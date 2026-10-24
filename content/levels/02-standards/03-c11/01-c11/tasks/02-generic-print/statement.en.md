---
title: "Printing any type"
---

In `print.h` define the macro `PRINT(x)` that prints a value and a newline, choosing the format by the type of `x`:

| Type | Output |
|---|---|
| `int` | `-5` |
| `unsigned` | `7` |
| `long long` | `9000000000` |
| `double` | three decimals: `3.142` |
| `char *`, `const char *` | in quotes: `"Sokil"` |
| `bool` | `true` or `false` |

`print.h` must include everything it needs itself (`<stdio.h>`, `<stdbool.h>`). A hidden program calls `PRINT` for
variables of each type.
