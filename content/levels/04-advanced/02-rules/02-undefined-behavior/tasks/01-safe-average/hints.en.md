## Direction

The sum of two `int`s fits in a wider type.

## Key idea

`long long` has at least 64 bits — the sum of two 32-bit values does not overflow in it, and C integer division rounds towards zero.

## Near solution

`return (int)(((long long)a + b) / 2);` — the result is always between `a` and `b`, so it fits back into an `int`.
