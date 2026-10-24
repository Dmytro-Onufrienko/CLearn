---
title: "A reliable number"
---

The header `parse.h` (do not change it):

```c
enum { PARSE_OK, PARSE_EMPTY, PARSE_GARBAGE, PARSE_RANGE };

int parse_int32(const char *s, int32_t *out);
```

Parse a decimal integer from a configuration string and return a code:

- `PARSE_OK` (0) — the number is written into `*out`;
- `PARSE_EMPTY` (1) — there are no digits (an empty string, only spaces, only a sign);
- `PARSE_GARBAGE` (2) — something other than spaces follows the number;
- `PARSE_RANGE` (3) — the number does not fit in `int32_t`.

Spaces at the start and end are allowed, and so is a `+` or `-` sign. The string has up to 10⁶ characters. On an
error do not change `*out`. Use `strtol` and `errno` (note: `long` is 32 bits in WebAssembly and 64 on a regular PC).

A hidden program prints the code and, for `PARSE_OK`, the value.

```
5
  -42
```

Answer: `0 -42`. For `12x` — `2`, for `2147483648` — `3`.
