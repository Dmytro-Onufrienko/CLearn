---
title: "Length without strlen"
---

Write `size_t my_strlen(const char *s)` — the number of characters before `'\0'`, without using `strlen`. The string
may be empty and may hold up to 10⁶ characters.

A hidden program reads the buffer capacity and the string, calls the function and prints the result.

```
5
radar
```

Answer: `5`.

```c
size_t my_strlen(const char *s);
```
