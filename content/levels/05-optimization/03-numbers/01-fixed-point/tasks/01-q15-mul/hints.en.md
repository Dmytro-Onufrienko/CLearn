## Direction

Widen to `int32_t` before multiplying: `(int32_t)a * b`.

## Key idea

Rounding means adding half of the lowest unit (`1 << 14`) before the shift by 15.

## Near solution

`int32_t p = ((int32_t)a * b + (1 << 14)) >> 15; if (p > INT16_MAX) p = INT16_MAX; if (p < INT16_MIN) p = INT16_MIN; return (int16_t)p;`
