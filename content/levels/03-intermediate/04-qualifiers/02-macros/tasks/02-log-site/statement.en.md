---
title: "A log with the call site"
---

In the header `log.h` define the macro `LOG(level, format, ...)` that prints the line

```
[LEVEL] function: message
```

- the level is a word without quotes (`INFO`, `WARN`, `ERROR`) that appears in the output as text;
- the function is the name of the function **from which** `LOG` is called;
- the message is formatted as in `printf`, followed by a newline;
- `LOG` must work **without** extra arguments too: `LOG(INFO, "boot")`;
- `LOG` is one statement: `if (…) LOG(…); else LOG(…);`.

A helper `static inline` function with a variable number of arguments (`<stdarg.h>`, `vprintf`) will do.

```
3400
```

Answer:

```
[INFO] main: boot
[WARN] check_battery: battery 3400 mV
[INFO] arm_motors: armed
[ERROR] main: low link at 12%
```
