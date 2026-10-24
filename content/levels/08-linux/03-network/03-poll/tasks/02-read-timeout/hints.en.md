## Direction

`struct pollfd p = { .fd = fd, .events = POLLIN };` and `poll(&p, 1, ms)`.

## Key idea

`poll` returns 0 — time ran out, do not call `read`; more than 0 — `read` will not block (even at end of data it returns 0 at once).

## Near solution

`do r = poll(&p, 1, ms); while (r < 0 && errno == EINTR); if (r < 0) return -1; if (r == 0) return -2; return read(fd, buf, n);`
