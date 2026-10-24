---
title: "A cooperative scheduler"
---

The header `sched.h` (do not change it):

```c
#define SCHED_MAX_TASKS 4
typedef void (*TaskFn)(void);

bool sched_add(TaskFn fn, uint32_t period_ms);   /* false when the table is full */
void sched_tick(void);                            /* from SysTick, every millisecond */
void sched_run_pending(void);                     /* from the main loop */
```

Implement a cooperative scheduler:

- a task with period P becomes ready at milliseconds P, 2P, 3P, …;
- `sched_tick` only **marks** ready tasks — no task runs inside the interrupt;
- `sched_run_pending` runs every marked task in the order added and clears the marks;
- the table holds `SCHED_MAX_TASKS` tasks; a fifth one is not added.

A hidden program adds tasks with periods from the input (and two with a 50 ms period) and prints the name and time of
each run.

```
5 12 26
```

Answer:

```
fast 5
fast 10
slow 12
fast 15
fast 20
slow 24
fast 25
```
