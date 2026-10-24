---
title: "A protocol frame for any standard"
---

The level's capstone task. A telemetry protocol frame on the wire:

| Byte | Contents |
|---|---|
| 0 | sync byte `0xA5` |
| 1 | `type` |
| 2–3 | `seq`, high byte first |
| 4–5 | `len` — the data length, high byte first |
| 6 … 6+len−1 | data |
| last | checksum: XOR of all preceding bytes |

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

In `proto.c` implement:

- `frame_encode` — writes the frame into `out` and returns the number of bytes; if `cap` is too small, it writes
  nothing and returns 0;
- `frame_decode` — checks the sync byte, the length (`n` must equal exactly `FRAME_OVERHEAD + len`) and the checksum;
  returns a new `Frame` in one block of memory (the caller frees it) or `NULL`.

The byte order on the wire must not depend on the platform — assemble numbers with shifts. The code must work with
any standard from C99 to C23 (the switch in the editor). Complexity: O(n) time and memory.

A hidden program encodes a frame, prints the first 6 bytes, the checksum and the size, decodes it back, then corrupts
one byte and checks that the damaged frame is rejected.

```
2 300 3 100 -1
10 20 30
```

(type, seq, data length, buffer capacity, the byte to corrupt or −1; then the data)

Answer:

```
wire a5 02 01 2c 00 03 checksum 89 total 10
decoded type=2 seq=300 len=3 sum=60
```
