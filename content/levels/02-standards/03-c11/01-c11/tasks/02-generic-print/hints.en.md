## Direction

Write a small print function for each type (`static inline` in the header), and let `_Generic` choose.

## Key idea

`_Generic((x), int: print_int, double: print_double, …)(x)` — the result of the choice is a function, called right away with `x`. A `char[32]` array turns into `char *` inside `_Generic`.

## Near solution

Cases `char *: print_str, const char *: print_str, bool: print_bool`; `print_bool` prints `v ? "true" : "false"`.
