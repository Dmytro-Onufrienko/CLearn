---
title: "A ring buffer for any standard"
---

## What to do

A telemetry library with a ring buffer of samples is built in different projects: an old one on C99, the main one on
C17 and a new one on C23. Write a header `ring.h` that works with **all** four standards C99, C11, C17, C23 (the switch
in the editor — check each):

- `bool` is available under every standard (C23 has it built in, older ones get it from `<stdbool.h>`);
- the capacity `RING_CAP` is set by whoever includes the header (16 if not set); check at compile time that it is a
  power of two: in C23 with `static_assert`, in C11 and C17 with `_Static_assert`, in C99 with an array of negative
  size;
- the buffer does not overwrite old values: if it is full, the new value is dropped.

## What is given

A hidden program defines `RING_CAP` as 8, includes `ring.h` and uses the type and the functions:

```c
typedef struct { … } Ring;   /* fields are up to you */

void ring_init(Ring *r);
size_t ring_size(const Ring *r);
bool ring_push(Ring *r, int16_t v);    /* false when full */
bool ring_pop(Ring *r, int16_t *out);  /* oldest value; false when empty */
```

Define the functions in the header as `static inline`. A hidden program runs the commands and prints the results. You
do not need to read anything from the keyboard.

## Input

The first line is the number of commands q (1 ≤ q ≤ 1000). Then q lines: `P v` — add the sample v (from −32768 to
32767), `O` — take the oldest, `S` — the size.

## Output

For `P`, `ok` or `full`; for `O`, the value or `empty`; for `S`, `size <count>`.

## Example explained

1, 2, 3 are added, the oldest is taken — 1. After `P 4` the buffer holds 2, 3, 4 — size 3. Then 2, 3, 4 are taken, and
the fifth `O` sees an empty buffer.

## Edge cases

Filling exactly to `RING_CAP` and trying to add one more, many wrap-arounds (the indices pass the end of the array),
taking from an empty buffer. A header that builds only with C23 (for example `static_assert` or `bool` without
conditional code) does not build with the default standard C99.
