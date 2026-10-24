---
title: "Copying a string safely"
---

Write

```c
size_t copy_str(char *dst, size_t size, const char *src);
```

that copies `src` into a buffer `dst` of `size` bytes:

- at most `size − 1` characters are copied, and the result **always** ends with `'\0'` (if `size > 0`);
- nothing is written beyond `size` bytes; with `size == 0` nothing is written to `dst` at all;
- it returns the length of `src` — so the caller sees the truncation (`result ≥ size`).

A hidden program prints the result, the buffer contents and whether the bytes past its end were touched.

```
8 5
radar
```

Answer:

```
len 5
"radar"
guard ok
```
