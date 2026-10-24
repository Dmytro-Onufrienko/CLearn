---
title: "Redirecting output"
---

A library prints debug messages to `stdout`, and they have to be collected in a file. Write

```c
int capture(void (*fn)(void), const char *path);
```

that for the duration of `fn()` redirects `stdout` into the file `path` (created or truncated, mode 0644), and then
returns `stdout` to where it was. It returns 0, or −1 if the file did not open.

A hidden program prints a line, calls `capture` with a function that prints two lines, prints another line, and then
the file's contents.

Answer:

```
before
after, rc 0
file: secret 1
file: secret 2
```
