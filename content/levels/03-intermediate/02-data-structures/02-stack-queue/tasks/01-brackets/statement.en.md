---
title: "Checking brackets"
---

Ground station commands contain nested brackets of three kinds: `()`, `[]`, `{}`. Write

```c
bool balanced(const char *s);
```

that returns `true` if every bracket is closed by one of the same kind in the right order. Other characters are
ignored. The string has up to 10⁶ characters and may be empty (then `true`).

A hidden program prints `yes` or `no`.

```
11
SET{a[1](2)}
```

Answer: `yes`. For `([)]` — `no`.
