## Direction

A counter of what was written, `done`; a loop while `done < n`, with `sys_write(fd, (const char *)buf + done, n - done)`.

## Key idea

−1 with `errno == EINTR` is not an error but a request to repeat; any other −1 is a real error.

## Near solution

`ssize_t w = sys_write(…); if (w < 0) { if (errno == EINTR) continue; return -1; } done += (size_t)w;`
