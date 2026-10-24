## Direction

Two small functions: `be16` and `le32`, each with shifts.

## Key idea

The signed value: assemble a `uint32_t` from little-endian bytes, then convert to `int32_t` via `memcpy` — this is defined for any value.

## Near solution

A size check without overflow: `if (n < 4) return -2; size_t count = be16(buf + 2); if ((n - 4) != count * 6) return -2;`. Record i starts at `buf + 4 + 6 * i`.
