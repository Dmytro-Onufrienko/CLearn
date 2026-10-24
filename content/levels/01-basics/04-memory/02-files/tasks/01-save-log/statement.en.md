---
title: "Writing a log"
---

Write `int save_log(const char *path, const int *a, int n)` that writes n readings into the text file `path`, one per
line, and returns 0. If the file cannot be opened, return −1.

A hidden program calls the function, prints the result, and then reads the file itself and prints the number of lines
and the sum.

```
log.txt 3
5 -2 10
```

Answer:

```
0
3 13
```

```c
int save_log(const char *path, const int *a, int n);
```
