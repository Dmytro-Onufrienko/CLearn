---
title: "Cleaning up after yourself"
---

The header `resources.h` (do not change it) provides wrappers that count open resources:

```c
FILE *res_open(const char *path, const char *mode);
void res_close(FILE *f);            /* NULL is allowed */
void *res_alloc(size_t size);
void res_free(void *p);             /* NULL is allowed */

int convert(const char *in_path, const char *out_path);
```

Implement `convert` using **only** these wrappers: read the whole file `in_path` into a buffer (its size via
`fseek`/`ftell`), turn Latin letters to upper case and write the result to `out_path`. The order: open the input →
allocate the buffer → read → open the output → write. Return codes:

| Code | When |
|---|---|
| 0 | success |
| −1 | the input file did not open |
| −2 | the buffer could not be allocated |
| −3 | the output file did not open |
| −4 | a read or write error |

On **every** path, successful or not, everything opened must be closed and everything allocated freed.

A hidden program creates the input file (or not), simulates running out of memory or an unavailable output file when
needed, and then prints the code, the number of unclosed files and unfreed blocks and, on success, the output file's
contents.

```
ok
set mode sport
```

Answer:

```
rc 0
open files 0, blocks 0
SET MODE SPORT
```
