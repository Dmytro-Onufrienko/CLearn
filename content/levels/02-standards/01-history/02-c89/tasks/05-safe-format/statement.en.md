---
title: "Firmware version without snprintf"
---

## What to do

A C89 module answers a version request with the string `v<major>.<minor>.<patch>`, for example `v1.2.3`, into a buffer
given by the caller. `snprintf`, which knows the buffer size, appeared only in C99, and `sprintf` writes as many bytes
as it likes. Write a function that never goes past the buffer. The standard in this task is fixed: C89.

## What is given

```c
int format_version(char *buf, size_t cap, unsigned major, unsigned minor, unsigned patch);
```

`cap` is the buffer size in bytes. If the string with its terminating `'\0'` fits, the function writes it and returns
the length without the `'\0'`. If not, it returns −1 and changes no byte of the buffer. A hidden program allocates a
buffer of exactly `cap` bytes (with a guard zone right after it), calls the function and prints the result. You do not
need to read anything from the keyboard.

## Input

The first line is the number of queries q (1 ≤ q ≤ 100). Then q lines of four integers: `cap` (from 0 to 64),
`major`, `minor`, `patch` (each from 0 to 4,294,967,295).

## Output

For each query, `<length> <string>` if the string was written, or `-1` if it did not fit. If the function touched bytes
outside the buffer, the hidden program prints `overflow`, and if it changed the buffer and returned −1,
`-1 buffer changed`.

## Example explained

`v1.2.3` is 6 characters, 7 bytes with the `'\0'`; a 16-byte buffer holds them: `6 v1.2.3`. `v10.20.30` is 9 characters
and 10 bytes, and the buffer has only 5: `-1`.

## Edge cases

A buffer exactly the string length (no room for the `'\0'` — that is already −1) and one byte larger, a buffer of size
0, the largest 10-digit numbers.
