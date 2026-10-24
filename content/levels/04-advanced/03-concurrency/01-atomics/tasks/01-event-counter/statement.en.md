---
title: "An atomic event counter"
---

The header `events.h` (do not change it):

```c
void event_record(void);     /* called from an interrupt */
unsigned event_take(void);   /* called from the main loop */
unsigned event_total(void);
```

In `events.c` implement a counter with `<stdatomic.h>`:

- `event_record` — register an event;
- `event_take` — return the number of events since the previous `event_take` and clear it in **one** atomic operation,
  so that an event arriving in between is not lost;
- `event_total` — how many events were registered overall.

A hidden program runs `R k` (k events), `T`, `S`.

```
5
R 3
T
R 2
T
S
```

Answer:

```
taken 3
taken 2
total 5
```
