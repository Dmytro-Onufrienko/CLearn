---
title: "Formatting a number yourself"
---

Write `size_t format_int(int32_t v, char *buf)` — writing a number as decimal digits into `buf` (12 bytes) with a
`'\0'` at the end, without `printf`/`snprintf`. It returns the string length. It must work for **every** `int32_t`,
including −2147483648.

```
4
0
-42
2147483647
-2147483648
```

Answer:

```
0 1
-42 3
2147483647 10
-2147483648 11
```
