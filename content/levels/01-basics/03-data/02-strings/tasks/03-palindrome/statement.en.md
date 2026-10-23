---
title: "Palindrome callsign"
---

Write `int is_palindrome(const char *s)`: 1 if the string reads the same both ways ignoring case, and 0 otherwise. The
string consists of Latin letters and digits, up to 10⁶ characters, and may be empty (an empty string is a
palindrome).

A hidden program reads the buffer capacity and the string, calls the function and prints the result.

```
5
Radar
```

Answer: `1`.

```c
int is_palindrome(const char *s);
```
