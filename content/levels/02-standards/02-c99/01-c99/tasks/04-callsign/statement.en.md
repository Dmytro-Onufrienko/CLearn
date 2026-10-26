---
title: "A callsign with snprintf"
---

## What to do

Each drone in a group has a callsign `<unit>-<number>`: the number always has four digits with leading zeros, for
example `HAWK-0042`. Write a function that writes the callsign into a buffer of a given size. If the buffer is small, it
writes as much as fits, always terminates the string with `'\0'` and returns the length of the full callsign — that
way the caller learns how much room is needed. This is exactly how C99's `snprintf` behaves.

## What is given

```c
int make_callsign(char *buf, size_t cap, const char *unit, uint16_t id);
```

`cap` is the buffer size in bytes; with `cap = 0` nothing is written to the buffer. A hidden program allocates a buffer
of exactly `cap` bytes (with a guard zone after it), calls the function and prints the result. You do not need to read
anything from the keyboard.

## Input

The first line is the number of queries q (1 ≤ q ≤ 100). Then q lines: `cap` (from 0 to 64), the unit name (a word of
up to 31 characters) and a number from 0 to 65535.

## Output

For each query, `<function result> <buffer contents>`, and for `cap = 0` just the number. If the function went past the
buffer, the hidden program prints `overflow`, and if it did not put a `'\0'`, `no terminator`.

## Example explained

`HAWK-0042` is 9 characters; a 16-byte buffer holds them and the `'\0'`: `9 HAWK-0042`. A 6-byte buffer holds only 5
characters and the `'\0'`: `HAWK-`, and the function still returns 9.

## Edge cases

`cap = 0`, a buffer exactly the callsign length (the last character gives way to the `'\0'`), the numbers 0 and 65535
(five digits — longer than four), a long unit name.
