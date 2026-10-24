## Direction

The "natural" loop — over a column, then over rows inside — jumps through memory by a whole row.

## Key idea

Zero `sums`, then go by rows: the inner loop over j reads `m` in order and adds to `sums[j]`.

## Near solution

A sum of a thousand values of 10⁹ is 10¹², so `int64_t`, and add the value as `(int64_t)`.
