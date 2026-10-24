---
title: "A buffer without silent loss"
---

The header `ring.h` (do not change it):

```c
#define RING_SIZE 16   /* a power of two */

bool ring_put(uint8_t b);      /* from the interrupt: false (and one more dropped byte) when full */
bool ring_get(uint8_t *b);     /* from the main loop: false when empty */
uint32_t ring_dropped(void);
```

In `ring.c` implement a ring buffer of `RING_SIZE` bytes for one writer (the interrupt) and one reader (the main
loop). When the buffer is full, `ring_put` **drops the new** byte, returns `false` and counts the loss: the start of a
message is worth more than its end.

A hidden program receives a line in the interrupt while the main loop is busy, then drains the buffer (a newline prints
as `/`) and prints the number of lost bytes.

```
telemetry frame number 42 ok
```

Answer: `got "telemetry frame " dropped 13`
