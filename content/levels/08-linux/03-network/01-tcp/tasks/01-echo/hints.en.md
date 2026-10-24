## Direction

`int c = accept(listen_fd, NULL, NULL);` — then work only with `c`, not `listen_fd`.

## Key idea

Data arrives in pieces: read in a loop until `read` returns 0, and write every piece back at once (also to the end).

## Near solution

`while ((n = read(c, buf, sizeof buf)) > 0) { write n bytes; total += n; } close(c); return total;`
