---
title: "A log module"
---

The header `log.h` (do not change it):

```c
#define LOG_CAPACITY 3

void log_add(const char *msg);   /* up to 31 characters, longer ones are cut */
size_t log_count(void);          /* messages added since the start or the last clear */
void log_print(void);
void log_clear(void);
```

In `log.c` implement a log that keeps the **last** `LOG_CAPACITY` messages. `log_print` prints the kept ones from the
oldest to the newest as `#k message`, where k is the message's number counting from 1. An empty log prints nothing.

All module state is `static`: the program has other modules with their own globals `count`, `head`, `entries`,
`buffer`, and the names must not clash.

```
6
A boot
A gps-lock
A armed
A takeoff
P
N
```

Answer:

```
#2 gps-lock
#3 armed
#4 takeoff
4
```
