---
title: "Producer and consumer"
---

The header `bq.h` (do not change it) describes a bounded queue of `BQ_CAPACITY` (4) values with a mutex and two
condition variables. In `bq.c` implement:

- `bq_put` — waits (`pthread_cond_wait`) while there is no room, puts the value at the end, wakes the consumer
  (`not_empty`);
- `bq_get` — waits while there is no value, takes from the front, wakes the producer (`not_full`);
- check the conditions in a `while` loop.

A hidden program: a producer thread puts the input values and finally −1, the main consumer thread takes up to −1 and
prints the count, the sum and whether the order was kept. There are more values than the capacity — the producer has
to wait.

```
1 2 3 4 5 6
```

Answer: `received 6, sum 21, in order`
