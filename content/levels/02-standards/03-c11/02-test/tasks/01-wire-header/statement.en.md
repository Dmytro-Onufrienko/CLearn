---
title: "A packet header from the wire"
---

## What to do

The packet header of a ground station is 8 bytes on the wire, multi-byte numbers high byte first:

| Byte | Field |
|---|---|
| 0 | `version` — must be 2 |
| 1 | `flags`: bit 0 — `ack`, bit 1 — `urgent`, bit 2 — `encrypted`, bits 3–7 — reserved, must be 0 |
| 2–3 | `seq` |
| 4–7 | `timestamp` |

In `header.h` describe the type `Header` with the fields `version`, `flags`, `seq`, `timestamp` (offsets 0, 1, 2, 4,
size 8) so that the flags are available both as the whole byte `h.flags` and one by one — `h.ack`, `h.urgent`,
`h.encrypted` (an anonymous union with an anonymous struct of bit fields). Pin the size and the offsets with
`_Static_assert`. Write the parsing function there too.

## What is given

```c
static inline bool header_parse(const uint8_t b[8], Header *out);
```

You write the function, in `header.h`. It fills `*out` and returns `true`, or returns `false` if the version is not 2
or a reserved bit is set. A hidden program first prints the size of `Header` and the field offsets, then parses each
header and prints the fields. You do not need to read anything from the keyboard.

## Input

The first line is the number of headers q (1 ≤ q ≤ 100). Then q lines of 8 bytes — two hex digits each, separated by
spaces.

## Output

The line `size 8 flags@1 seq@2 timestamp@4`, then for each header
`v=… ack=… urgent=… encrypted=… flags=<two hex digits> seq=… timestamp=…` or `rejected`.

## Example explained

`02 05 01 2c 00 00 03 e8`: version 2; flags `05` = bits 0 and 2 — `ack` and `encrypted`; `seq` = `0x012c` = 300;
`timestamp` = `0x000003e8` = 1000. The second header has version 1 — `rejected`.

## Edge cases

A reserved bit 3 or 7, all three flags, the largest `seq` and `timestamp`. Copying the bytes into the struct with
`memcpy` would give the platform's byte order (low byte first) — the numbers would come out different.
