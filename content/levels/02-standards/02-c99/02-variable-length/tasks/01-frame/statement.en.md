---
title: "A variable-length packet"
---

## What to do

In `frame.c` implement `frame_new`: allocate **one** block for the header and `len` values, fill in the fields, copy
the values and return the pointer (or `NULL` when there is no memory). The caller frees the frame with one `free`.

## What is given

The header `frame.h` (do not change it):

```c
typedef struct {
    uint16_t id;
    uint16_t len;
    int16_t data[];
} Frame;

Frame *frame_new(uint16_t id, const int16_t *values, uint16_t len);
```

A hidden program reads the values, creates a frame with `id = 7`, prints its fields and frees it with one `free`. You
do not need to read anything from the keyboard.

## Input

The first line is the number of values `len` (0 ≤ len ≤ 65535). The second is `len` integers separated by spaces, each
from −1000 to 1000.

## Output

One line: `id len data_sum` — as the hidden program prints it from the frame you returned.

## Example explained

A frame of three values 4, 8, 15: `id` is 7, `len` is 3, the sum 4 + 8 + 15 = 27.

## Edge cases

An empty frame (`len = 0`), negative values. Copying `len` bytes instead of `len` elements of 2 bytes spoils the second
half of the data.
