---
title: "A telemetry line"
---

## What to do

A telemetry frame has a header and a variable number of values in a flexible array member. For the log it must be
written as one line `t=<time> temp=<temperature> n=<count> [<values separated by commas>]` into a buffer of a given
size. Write a function that behaves like `snprintf`: it writes at most `cap` bytes, always terminates the string with
`'\0'` (if `cap > 0`) and returns the length of the full line, even if it did not fit.

## What is given

The header `tlm.h` (do not change it):

```c
typedef struct {
    uint64_t time_us;
    int8_t temp;
    uint16_t count;
    int16_t values[];
} Tlm;

int tlm_format(char *buf, size_t cap, const Tlm *t);
```

A hidden program builds the frame in one memory block, allocates a buffer of exactly `cap` bytes (with a guard zone
after it), calls the function and prints the result. You do not need to read anything from the keyboard.

## Input

The first line is `cap` (from 0 to 10⁶), the time in microseconds (from 0 to 2⁶⁴ − 1), the temperature (from −128 to
127) and the number of values n (0 ≤ n ≤ 65535). The second line is n values separated by spaces, each from −32768 to
32767.

## Output

`<function result> <buffer contents>`, and for `cap = 0` just the number. If the function went past the buffer, the
hidden program prints `overflow`, and if it did not put a `'\0'`, `no terminator`.

## Example explained

A frame with the time 5,000,000,000 µs, the temperature −5 and the values 10, −20, 30 gives the line
`t=5000000000 temp=-5 n=3 [10,-20,30]` — 36 characters; a 64-byte buffer holds it.

## Edge cases

A frame without values (`[]`), a buffer the line does not fit into (truncation in the middle of a number, but the full
length in the result), `cap = 0` and `cap = 1`, the largest time 2⁶⁴ − 1, the extreme values of `int8_t` and `int16_t`.
