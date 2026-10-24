---
title: "One library for every standard"
---

Write a header `compat.h` with which library code builds on **C99, C11, C17 and C23** (the switch in the editor —
check each):

- `bool`, `true`, `false` are available under every standard (C23 has them built in, earlier versions get them from
  `<stdbool.h>`);
- the macro `STATIC_CHECK(condition, "message")` checks a condition at compile time at file scope: in C23 through
  `static_assert`, in C11 and C17 through `_Static_assert`, and in C99, which has neither, through an array of
  negative size that does not compile when the condition is false.

A hidden program uses `STATIC_CHECK` and `bool` and prints which readings are within 0…100.

```
2
10 -5
```

Answer:

```
ok
bad
```
