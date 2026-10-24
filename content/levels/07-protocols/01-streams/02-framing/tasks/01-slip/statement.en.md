---
title: "Decoding SLIP"
---

SLIP separates frames with the `END` byte (0xC0); in the data `END` is sent as `ESC ESC_END` (0xDB 0xDC), and `ESC` as
`ESC ESC_ESC` (0xDB 0xDD). The header `slip.h` (do not change it) describes the decoder state and the function

```c
int slip_feed(SlipDecoder *d, uint8_t byte);
```

that handles **one** byte. The rules:

- `END` ends a frame: return its length (the data is in `d->buf`), 0 for an empty frame, −1 if the frame is damaged;
  after `END` the decoder is ready for a new frame;
- after `ESC` only `ESC_END` and `ESC_ESC` are allowed; anything else damages the frame;
- a frame longer than `SLIP_MAX` bytes is damaged too; the bytes of a damaged frame are ignored until `END`.

A hidden program feeds the bytes and prints the frames.

```
8
c0 01 db dc 02 c0 db dd
```

Answer: `frame: 01 c0 02` (the last two bytes start an unfinished frame).
