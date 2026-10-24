---
title: "A state machine of functions"
---

The header `fsm.h` (do not change it):

```c
typedef struct State State;
struct State {
    State (*on_event)(char event);   /* returns the next state */
    const char *name;
};

State start(void);
```

Each state is a function that receives an event and returns the next state. In `fsm.c` implement the drone's
automaton:

| State | Event → new state |
|---|---|
| `IDLE` (initial) | `A` → `ARMED` |
| `ARMED` | `T` → `FLYING`, `D` → `IDLE` |
| `FLYING` | `L` → `LANDING` |
| `LANDING` | `G` → `IDLE` |
| `FAILSAFE` | — (stays forever) |

The event `E` from any state except `FAILSAFE` goes to `FAILSAFE`. Any other event leaves the state unchanged.
`start()` returns `IDLE`.

A hidden program feeds a string of events (up to 10⁶) and prints the final state and the number of state changes.

```
4
AXTE
```

Answer: `FAILSAFE 3`.
