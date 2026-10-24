## Direction

`cmp r0, r1` + `bls` is `if (x <= y)` jumping to the second branch; otherwise the first one runs.

## Key idea

The first branch: `(x − y) >> 1`. The second: `(y << 3)` plus `x & 7`.

## Near solution

`if (x > y) return (x - y) >> 1; return (y << 3) + (x & 7);` — `adds` here is the same as `|`: the low three bits of `y << 3` are zero.
