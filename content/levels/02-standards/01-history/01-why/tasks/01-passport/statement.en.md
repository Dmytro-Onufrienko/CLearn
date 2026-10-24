---
title: "Compiler passport"
---

Write `const char *standard_name(long version)` that returns the name of the standard for a value of
`__STDC_VERSION__`:

| `version` | Name |
|---|---|
| `0` (macro not defined) | `C89` |
| `199409` | `C95` |
| `199901` | `C99` |
| `201112` | `C11` |
| `201710` | `C17` |
| `202311` | `C23` |
| anything else | `unknown` |

A hidden program reads the count and the values, and prints the name for each.

```
2
199901
201710
```

Answer:

```
C99
C17
```
