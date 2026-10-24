---
title: "Writing it all"
---

`sys_write` from `sys.h` behaves like `write(2)` on a pipe under signals: it writes only part of the data, and sometimes
returns −1 with `errno == EINTR` having written nothing. In `writeall.c` write:

```c
ssize_t write_all(int fd, const void *buf, size_t n);
```

that writes **all** n bytes with `sys_write`: it repeats after a partial write, repeats after `EINTR`, and returns −1
on any other error. On success it returns n.

A hidden program writes the input lines to the output, and at the end prints the results, including a call for an
invalid descriptor (−1).

```
telemetry ok
```

Answer:

```
telemetry ok
returned 13 -1
```
