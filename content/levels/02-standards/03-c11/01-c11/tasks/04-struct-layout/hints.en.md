## Direction

Walk through the fields in order, keeping the current offset — the end of the previous field — and the largest alignment.

## Key idea

Rounding up to a multiple of `a`: `(x + a − 1) / a * a`. The difference between the rounded and the current offset is empty bytes. At the end, round the end of the last field up to the struct alignment the same way.

## Near solution

`at = (offset + size - 1) / size * size; padding += at - offset; offset = at + size; align = max(align, size);` after the loop `total = (offset + align - 1) / align * align; padding += total - offset;`
