## Direction

Checks one after another, each with an early `return`; check the length **before** computing the sum.

## Key idea

The checksum covers the header too: the XOR of bytes 0 to `n − 2` must equal `p[n − 1]`.

## Near solution

`size_t len = (size_t)p[2] << 8 | p[3]; if (n != 5 + len) return PKT_BAD_LENGTH;` — `n ≥ 5` is already checked, so `p[2]` and `p[3]` exist.
