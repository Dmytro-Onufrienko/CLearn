## Direction

Checking "the result got smaller" is too late: the operation itself is already UB.

## Key idea

For `x > 0` the overflow happens if `s > INT32_MAX - x`; for `x < 0`, if `s < INT32_MIN - x`. These expressions do not overflow themselves.

## Near solution

`int32_t s = 0; for (…) { int32_t x = a[i]; if ((x > 0 && s > INT32_MAX - x) || (x < 0 && s < INT32_MIN - x)) return false; s += x; } *out = s; return true;`
