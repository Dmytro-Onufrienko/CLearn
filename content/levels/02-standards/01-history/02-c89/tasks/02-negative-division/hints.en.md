## Direction

First compute `q = a / b` and `r = a - q * b` — this rule holds in every standard.

## Key idea

If the remainder is not zero and its sign differs from the sign of `b`, the quotient was rounded up — decrease it by 1.

## Near solution

`int q = a / b, r = a - q * b; if (r != 0 && ((r < 0) != (b < 0))) q--; return q;`
