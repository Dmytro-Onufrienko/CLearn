---
title: "A protocol packet for any standard"
---

## What to do

The capstone task of the level. A telemetry protocol frame on the wire:

| Byte | Content |
|---|---|
| 0 | sync byte `0xA5` |
| 1 | `type` |
| 2–3 | `seq`, high byte first |
| 4–5 | `len` — data length, high byte first |
| 6 … 6+len−1 | data |
| last | checksum: XOR of all previous bytes |

In `proto.c` implement:

- `frame_encode` — writes the frame into `out` and returns the number of bytes; if `cap` is too small, it writes
  nothing and returns 0;
- `frame_decode` — checks the sync byte, the length (`n` must be exactly `FRAME_OVERHEAD + len`) and the checksum;
  returns a new `Frame` in one memory block (the caller frees it) or `NULL`.

The byte order on the wire must not depend on the platform — build the numbers with shifts. The code must work with
any standard from C99 to C23 (the switch in the editor). Complexity — O(n) in time and memory.

## What is given

The header `proto.h` (do not change it):

```c
#define FRAME_SYNC 0xA5
#define FRAME_OVERHEAD 7

typedef struct {
    uint8_t type;
    uint16_t seq;
    uint16_t len;
    uint8_t payload[];
} Frame;

size_t frame_encode(const Frame *f, uint8_t *out, size_t cap);
Frame *frame_decode(const uint8_t *in, size_t n);
```

A hidden program builds a frame, encodes it into a buffer of the given capacity, prints the first 6 bytes, the
checksum and the size, decodes it back, and then (if asked) corrupts one byte and checks that the damaged frame is
rejected. You do not need to read anything from the keyboard.

## Input

The first line is five integers: `type` (0–255), `seq` (0–65535), the data length (0–65535), the buffer capacity in
bytes and the index of the byte to corrupt (−1 — do not corrupt). The second line is the data bytes (each 0–255)
separated by spaces.

## Output

If the buffer is too small, the line `too small`. Otherwise the line `wire <6 bytes> checksum <byte> total <size>`
(bytes as two hex digits each), then `decoded type=… seq=… len=… sum=…` (the sum of the data bytes) or
`decoded: rejected`, and if a byte was corrupted, `corrupt: rejected` or `corrupt: accepted`.

## Example explained

`seq` = 300 = `0x012C`: the high byte `01` comes first, then `2c`; the length 3 is `00 03`. The frame takes 7 + 3 = 10
bytes, the 100-byte buffer holds them. The XOR of all 9 bytes gives `89`, and the data sum is 10 + 20 + 30 = 60.

## Edge cases

A buffer exactly the frame size and one byte smaller, empty data, `seq` = 65535, a corrupted sync byte, length byte and
data byte.
