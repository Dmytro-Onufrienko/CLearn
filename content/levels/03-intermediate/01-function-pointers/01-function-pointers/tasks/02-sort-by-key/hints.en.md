## Direction

Three comparison functions and an array `int (*const CMP[])(const void *, const void *)` from which you take the one for `key`.

## Key idea

Do not subtract: `a->value - b->value` overflows for 2·10⁹ and −2·10⁹. Write `(a > b) - (a < b)`.

## Near solution

For descending order swap the arguments of the comparison; on equality return the comparison of `id`.
