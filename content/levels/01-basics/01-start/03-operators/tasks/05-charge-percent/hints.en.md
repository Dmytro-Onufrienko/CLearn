## Direction

Everything can be done in integers; what matters is the order of multiplication and division.

## Key idea

Integer division drops the fraction immediately. Divide first, and `r / c` is always 0 for r < c. Multiply by 100 first, then divide.

## Near solution

`printf("%d\n", r * 100 / c);` — 20 000 · 100 = 2 000 000 fits in an `int`.
