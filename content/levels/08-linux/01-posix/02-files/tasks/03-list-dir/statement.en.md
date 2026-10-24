---
title: "Walking a directory"
---

Write

```c
int list_dir(const char *path);
```

that prints the **regular files** of a directory (without `.`, `..` and subdirectories) as `name size`, sorted by name
(`strcmp`), and returns their number (−1 if the directory did not open). Up to 64 files, names up to 63 characters.

A hidden program creates a `data` directory with an `archive` subdirectory and the files from the input (`name size`),
calls the function and prints the count.

```
flight-03.log 12
config.ini 4
```

Answer:

```
config.ini 4
flight-03.log 12
2 files
```
