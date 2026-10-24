## Direction

A loop `while ((n = read(0, buf, sizeof buf)) > 0)`: 0 is the end of input, −1 an error.

## Key idea

Write `n` bytes, not `sizeof buf`: after what was read the buffer holds leftovers of the previous block or garbage.

## Near solution

Inside: `ssize_t off = 0; while (off < n) { ssize_t w = write(1, buf + off, n - off); if (w < 0) return 1; off += w; }`.
