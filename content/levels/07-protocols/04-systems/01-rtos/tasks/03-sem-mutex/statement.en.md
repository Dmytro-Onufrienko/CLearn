---
title: "A semaphore and a mutex"
---

The header `sync.h` (do not change it) describes a counting semaphore and a recursive mutex. In `sync.c` implement:

- `sem_give_from_isr` — `count + 1` if `count < max` (otherwise `false`);
- `sem_try_take` — `count − 1` if `count > 0`; do the check and the decrement in a **critical section**
  (`__disable_irq()` … `__enable_irq()`), because `give` comes from an interrupt;
- `mutex_lock(m, task)` — a free mutex becomes `task`'s (`depth = 1`); the owner may lock again (`depth + 1`); anyone
  else gets `false`;
- `mutex_unlock(m, task)` — the owner only: `depth − 1`, at zero the mutex is free (`owner = −1`); a non-owner gets
  `false`.

A hidden program runs the commands `G`, `T`, `L task`, `U task` (0 is A, 1 is B) with a `max = 2` semaphore and prints
the result and the state.

```
4
L 0
L 1
U 1
U 0
```

Answer:

```
L A ok (count 0, owner 0)
L B no (count 0, owner 0)
U B no (count 0, owner 0)
U A ok (count 0, owner -1)
```
