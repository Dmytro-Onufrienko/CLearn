## Direction

The line has parts: the header, then the values one by one, then `]`. Append each part with `snprintf` at the current position and keep the full length separately from how much actually fit.

## Key idea

The write position may go past `cap`, the full length must not stop. So write to `buf + min(pos, cap)` with the size `cap − min(pos, cap)`: once the room is gone, `snprintf` gets the size 0 and writes nothing, but still returns the length. The formats are `PRIu64`, `PRId8`, `PRIu16`, `PRId16`.

## Near solution

`size_t at = pos < cap ? pos : cap; int n = snprintf(cap ? buf + at : buf, cap ? cap - at : 0, …); pos += n;` — for the header, for each value (`i ? ",%" PRId16 : "%" PRId16`) and for `]`; return `(int)pos`.
