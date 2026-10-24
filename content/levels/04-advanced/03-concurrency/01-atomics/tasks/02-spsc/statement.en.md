---
title: "A queue for two threads"
---

The header `spsc.h` (do not change it):

```c
#define SPSC_CAPACITY 8   /* a power of two */

typedef struct {
    int data[SPSC_CAPACITY];
    atomic_uint head;   /* advanced only by the consumer */
    atomic_uint tail;   /* advanced only by the producer */
} Spsc;

void spsc_init(Spsc *q);
bool spsc_push(Spsc *q, int v);   /* producer: false when full */
bool spsc_pop(Spsc *q, int *out); /* consumer: false when empty */
```

Implement a lock-free "one writer, one reader" ring queue:

- `head` and `tail` are **free-running counters** (they grow without bound and wrap as `unsigned`), the slot is
  `counter % SPSC_CAPACITY`; the number of elements is `tail - head`, so exactly `SPSC_CAPACITY` elements fit;
- the producer writes the data and then publishes `tail` with `memory_order_release`; the consumer reads `tail` with
  `memory_order_acquire` (and the other way round for `head`).

A hidden program runs `P v` and `G` and prints `ok`/`full`, a value or `empty`.

```
4
P 1
P 2
G
G
```

Answer:

```
ok
ok
1
2
```
