## Direction

A loop `while (pos + 1 < n)` with three branches: no sync, a bad frame, a good frame. Zero `*st` at the start.

## Key idea

The "frame fits" check without overflow: `size > n - pos` (not `pos + size > n`). The count byte exists only if `n - pos >= 3`.

## Near solution

A `float` from bytes: assemble a big-endian `uint32_t` with shifts, then `memcpy(&f, &u, 4)`. The checksum is a `uint16_t` summed with modular wrap-around, compared with `s[end-2] | s[end-1] << 8`. After a bad frame only `pos++`, not `pos += size`.
