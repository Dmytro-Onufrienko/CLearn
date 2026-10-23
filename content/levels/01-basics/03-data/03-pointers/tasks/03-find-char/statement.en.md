---
title: "Finding a character"
---

Write `const char *find_char(const char *s, char c)` that returns a pointer to the first occurrence of `c` in `s`, or
`NULL` if there is none. `c` is not `'\0'`; the string has up to 10⁶ characters.

A hidden program reads the capacity and the character, then the string, calls the function and prints the position of
the character found or `-1`.

```
6 l
hello!
```

Answer: `2`.

```c
const char *find_char(const char *s, char c);
```
