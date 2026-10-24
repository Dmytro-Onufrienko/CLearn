## Direction

A table of records `{ fn, period, left, due }` and a task counter — all `static` in `sched.c`.

## Key idea

`sched_tick` decrements each task's `left`; at zero, `left = period` and `due = true`. The task function itself is not called here.

## Near solution

`sched_run_pending`: `for (i) if (tasks[i].due) { tasks[i].due = false; tasks[i].fn(); }` — clear the mark **before** the call so a new tick during the run is not lost.
