---
title: "A variable-length packet"
---

The header `frame.h` (do not change it):

```c
typedef struct {
    uint16_t id;
    uint16_t len;
    int16_t data[];
} Frame;

Frame *frame_new(uint16_t id, const int16_t *values, uint16_t len);
```

In `frame.c` implement `frame_new`: allocate **one** block for the header and `len` values, fill in the fields, copy
the values and return the pointer (or `NULL` when there is no memory). The caller frees the frame with one `free`.
`len` is from 0 to 65535.

A hidden program creates a frame with `id = 7` and prints `id len data_sum`.

```
3
4 8 15
```

Answer: `7 3 27`.
