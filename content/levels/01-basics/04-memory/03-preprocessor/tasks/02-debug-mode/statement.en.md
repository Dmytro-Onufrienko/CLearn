---
title: "Debug mode"
---

In the header `log.h` define the macro `LOG(msg)`:

- when `DEBUG` is defined — it prints `[debug] ` and the string `msg` with a newline;
- otherwise — it does nothing and leaves no code in the program.

The macro has to work as an ordinary statement, including in `if (…) LOG(m); else …`.

A hidden program includes `log.h` twice: in one file with `#define DEBUG`, in another without. For the line `1 armed`
the debug part calls `LOG`, for `0 …` it prints `skip`; the part without `DEBUG` always calls `LOG`.

```
2
1 armed
0 ignored
```

Answer:

```
[debug] armed
skip
```
