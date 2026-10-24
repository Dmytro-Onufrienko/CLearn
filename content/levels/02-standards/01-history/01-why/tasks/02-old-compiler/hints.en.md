## Direction

Build the program and read the errors: a C89 compiler does not know the words `inline` and `restrict`.

## Key idea

In C89 `inline` is an ordinary name, so `static inline int` reads as an unknown type. Remove `inline` (keep `static`) and `restrict`.

## Near solution

A sum of squares up to 10¹² does not fit in `long` on a 32-bit platform, and C89 has no `long long`. Sum in `double`: 10¹² is represented exactly; print with `%.0f`.
