---
title: "Copying a string"
---

Write `char *my_strdup(const char *s)` that allocates new memory, copies the string into it together with `'\0'`
and returns a pointer to the copy (or `NULL` when there is no memory). The string has up to 10⁶ characters and may be
empty. Do not use the library `strdup`.

A hidden program calls the function, overwrites the original and prints the copy with `|` at the end.

```
5
radar
```

Answer: `radar|`.

```c
char *my_strdup(const char *s);
```
