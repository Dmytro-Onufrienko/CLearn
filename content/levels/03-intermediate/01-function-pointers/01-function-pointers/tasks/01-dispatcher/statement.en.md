---
title: "Command dispatcher"
---

The header `commands.h` (do not change it):

```c
enum command { CMD_STATUS, CMD_ARM, CMD_DISARM, CMD_THROTTLE, CMD_COUNT };

typedef int (*Handler)(int arg);

int cmd_status(int arg);
int cmd_arm(int arg);
int cmd_disarm(int arg);
int cmd_throttle(int arg);

int dispatch(unsigned code, int arg);
```

The handlers are already written. In `dispatch.c` implement `dispatch`: a `Handler` table by command code (no
`switch`), a call of the handler with `arg`, and its result returned. For an unknown code (`code ≥ CMD_COUNT`) return
−1 without calling anything.

A hidden program prints what the handler did and the result of `dispatch`.

```
2
1 0
3 75
```

Answer:

```
arm
-> 1
throttle 75
-> 75
```
