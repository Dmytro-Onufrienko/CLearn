## Direction

`_Generic((x), type: expression, …)` picks an expression by the type of `x` at compile time, without evaluating `x`. You need two such selections — for the minimum and for the maximum.

## Key idea

`<limits.h>` has a pair of constants for each type: `SCHAR_MIN`/`SCHAR_MAX`, `UCHAR_MAX`, `SHRT_MIN`/`SHRT_MAX`, `USHRT_MAX`, `INT_MIN`/`INT_MAX`, `UINT_MAX`, `LLONG_MIN`/`LLONG_MAX`, `ULLONG_MAX`. The minimum of unsigned types is 0. `signed char` and `char` are different types for `_Generic`.

## Near solution

`#define MAX_OF(x) _Generic((x), signed char: SCHAR_MAX, unsigned char: UCHAR_MAX, short: SHRT_MAX, …, unsigned long long: ULLONG_MAX)` and the same for `MIN_OF`.
