---
title: "A ring queue"
---

The header `ring.h` (do not change it):

```c
#define RING_CAPACITY 4

typedef struct {
    int data[RING_CAPACITY];
    unsigned head, tail, count;
} Ring;

void ring_init(Ring *r);
bool ring_push(Ring *r, int v);
bool ring_pop(Ring *r, int *out);
unsigned ring_size(const Ring *r);
```

In `ring.c` implement a ring queue on the `data` array:

- `ring_push` — appends; if the queue is full, changes nothing and returns `false`;
- `ring_pop` — takes the oldest element into `*out`; if the queue is empty — `false`;
- `ring_size` — the number of elements.

Each operation is O(1), without `malloc`. A hidden program runs the commands `P v`, `G`, `S` and prints the results.

```
7
P 1
P 2
G
P 3
S
G
G
```

Answer:

```
ok
ok
1
ok
2
2
3
```
