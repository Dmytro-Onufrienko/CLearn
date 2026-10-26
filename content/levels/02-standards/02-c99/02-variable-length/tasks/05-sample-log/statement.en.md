---
title: "A growing log"
---

## What to do

A drone's black box writes samples into a log whose length is not known in advance. The log is one memory block: a
header with counters and a flexible array member `items[]` with the data. Write the function that appends a sample:
when there is no room, it grows the block with `realloc` **twice as large** (the first block holds 4 samples), so
appending n samples takes O(n).

## What is given

The header `log.h` (do not change it):

```c
typedef struct {
    size_t len;        /* values stored */
    size_t cap;        /* values that fit without growing */
    int16_t items[];
} Log;

Log *log_push(Log *log, int16_t value);
```

`log` may be `NULL` — an empty log. The function returns the log (the block may have moved) or `NULL` when out of
memory: then the old log stays valid. A hidden program appends all samples one by one, then prints a summary and
checks the capacity. It frees the log with one `free`. You do not need to read anything from the keyboard.

## Input

The first line is the number of samples n (0 ≤ n ≤ 10⁶). The second is n integers separated by spaces, each from −1000
to 1000.

## Output

If there are no samples, `empty`. Otherwise a line `len <count> sum <sum> last <last>` and a line `cap ok` if the
capacity is not less than the count and not more than twice the count plus 8 (otherwise `cap bad`).

## Example explained

The samples 5, −3, 10 fit into the first block of 4: `len 3`, the sum 12, the last 10, capacity 4 — `cap ok`.

## Edge cases

No samples, exactly 4 and 5 samples (the first growth), many samples — after each move of the block the earlier data
must survive.
