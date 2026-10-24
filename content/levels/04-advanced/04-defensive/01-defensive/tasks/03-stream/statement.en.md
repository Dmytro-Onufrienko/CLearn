---
title: "Robust parsing of a frame stream"
---

The level's capstone task. A radio receiver produces a byte stream in which frames are interleaved with junk, and some
frames are damaged or cut off. A frame:

| Bytes | Field |
|---|---|
| 0–1 | sync `55 AA` |
| 2 | number of readings C, from 1 to 16 |
| then C × 6 | a reading: `id` (`uint16_t`, big-endian) and `value` (`float`, big-endian) |
| last 2 | checksum: the sum of all preceding bytes of the frame modulo 65536, **little-endian** |

The header `stream.h` (do not change it):

```c
typedef struct {
    size_t frames, bad, readings;
    double sum;    /* of all readings in good frames */
    float max;     /* the largest reading; meaningful when readings > 0 */
} StreamStats;

void scan_stream(const uint8_t *s, size_t n, StreamStats *st);
```

Parsing rules (position `pos` from 0):

- if there is no `55 AA` at `pos` — `pos += 1`;
- if there is, but the frame is **bad** (C outside 1…16, the frame does not fit before the end of the stream, a wrong
  checksum) — `bad += 1` and `pos += 1`: a good frame may start inside a bad one;
- if the frame is good — count all its readings, `frames += 1`, and `pos` goes right past the frame.

No undefined behaviour: fields with shifts, the `float` via `memcpy`, bounds checks without overflow. Complexity: O(n)
time, O(1) memory.

A hidden program prints the statistics.

```
11
55 aa 01 00 01 3f c0 00 00 00 02
```

Answer: `frames 1 bad 0 readings 1 sum 1.500 max 1.500`
