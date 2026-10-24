---
title: "A clean shutdown"
---

Before a companion computer powers off, the system sends processes `SIGTERM`: they must save their state and exit, not
crash in the middle of a write. The header `sig.h` (do not change it):

```c
void install_handlers(void);
bool should_stop(void);
```

- `install_handlers` installs, with `sigaction`, a `SIGTERM` handler that only sets a `volatile sig_atomic_t` flag;
- `should_stop` returns whether the signal has arrived.

A hidden program works in a loop until `should_stop()` becomes true; a child process sends it `SIGTERM` after 50 ms.

Answer:

```
SIGTERM received, state saved, worked before it
```
