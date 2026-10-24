---
title: "System state from /proc"
---

A companion computer's watchdog process tracks memory, uptime and the state of other processes — all from kernel files.
Following the header `procinfo.h` (do not change it), write:

- `long mem_total_kb(void)` — the number from the `MemTotal:` line of `/proc/meminfo` (in kB);
- `double uptime_seconds(void)` — the first number from `/proc/uptime`;
- `char process_state(int pid)` — the state letter from `/proc/<pid>/stat` (the field after the name in parentheses),
  or `'?'` if there is no such process.

A process name in parentheses may contain spaces and parentheses — for example, `cam (main) 1`.

A hidden program compares memory and uptime with the data from `sysinfo`, then checks the states of the processes from
the input: itself, a stopped one, a zombie and one that does not exist.

```
self
zombie
```

Answer:

```
memory: matches the kernel
uptime: matches the kernel
self: R
zombie: Z
```
