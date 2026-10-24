---
title: "No race"
---

Several threads increment a shared `counter` with `slow_increment` from `race.h`: it reads the value, gives the
processor to other threads and only then writes — like any "read-modify-write", only slowly.

In `worker.c` write the thread function

```c
void *worker(void *arg);
```

that calls `slow_increment(&counter)` 1000 times so that no increment is lost: each call under a mutex (create it
yourself).

A hidden program starts the given number of threads and prints the counter. For 4 threads the answer is `counter 4000`.
