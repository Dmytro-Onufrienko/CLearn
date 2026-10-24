## Direction

The sine is symmetric: the second quarter mirrors the first, the third and fourth are the first two negated. So a 90° table is enough.

## Key idea

Mirroring with `0x4000 − p` gives values from 1 to 0x4000; at 0x4000 the index is 64 — that is exactly why the table has 65 points.

## Near solution

The difference of neighbouring points is positive and `f < 256`, so the product fits in `int32_t`, and the shift by 8 is plain interpolation.
