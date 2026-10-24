---
title: "An error code table"
---

In the header `errors.h` describe the error codes with **one** X-macro and generate from it:

- `enum error` with the names `ERR_OK`, `ERR_TIMEOUT`, `ERR_CRC`, `ERR_RANGE`, `ERR_BUSY` (in this order) and
  `ERR_COUNT` at the end;
- `const char *error_name(int code)` — the constant's name as a string (`"ERR_CRC"`);
- `const char *error_text(int code)` — the description.

| Code | Description |
|---|---|
| `ERR_OK` | `ok` |
| `ERR_TIMEOUT` | `no reply from the device` |
| `ERR_CRC` | `checksum mismatch` |
| `ERR_RANGE` | `value out of range` |
| `ERR_BUSY` | `bus is busy` |

For an unknown code: the name `ERR_UNKNOWN`, the description `unknown error`. The functions are `static inline` in the
header.

```
2
0
2
```

Answer:

```
5 codes
0 ERR_OK: ok
2 ERR_CRC: checksum mismatch
```
