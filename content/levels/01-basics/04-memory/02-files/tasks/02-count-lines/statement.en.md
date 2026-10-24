---
title: "Counting lines"
---

Write `long count_lines(const char *path)` that returns the number of lines in a text file, or −1 if the file cannot
be opened. The last line may not end with `'\n'` — it still counts. An empty file has 0 lines. The file may be
large: do not read it into memory whole.

A hidden program creates `journal.txt` (or does not), calls the function and prints the result.

File:

```
ok
ok
```

Answer: `2`.

```c
long count_lines(const char *path);
```
