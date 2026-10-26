## Direction

A macro that only substitutes text cannot evaluate an argument once and return its value. A function can — but each type needs its own.

## Key idea

Write four `static inline` functions (`clamp_int`, `clamp_uint`, `clamp_llong`, `clamp_double`) and let `_Generic((x), …)` pick one by the type of `x`; the call is `(...)(x, lo, hi)`. Function arguments are evaluated exactly once, and the result type is the function's return type.

## Near solution

`#define CLAMP(x, lo, hi) _Generic((x), int: clamp_int, unsigned: clamp_uint, long long: clamp_llong, double: clamp_double)((x), (lo), (hi))`
