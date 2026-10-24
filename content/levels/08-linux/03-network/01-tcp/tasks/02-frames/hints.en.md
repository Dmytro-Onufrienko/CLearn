## Direction

Two helpers: "write exactly n" and "read exactly n" — both in a loop, `read` with 0 or −1 means the end.

## Key idea

The length: `len = header[0] << 8 | header[1]` — high byte first. The data is read with the same "exactly n", because it too arrives in pieces.

## Near solution

`if (read_exact(fd, header, 2) != 0) return -1; len = …; if (len > cap) return -2; if (read_exact(fd, buf, len) != 0) return -1; return (int)len;`
