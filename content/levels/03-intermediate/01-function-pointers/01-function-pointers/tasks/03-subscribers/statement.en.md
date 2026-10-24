---
title: "Subscribing to events"
---

The header `events.h` (do not change it):

```c
#define MAX_SUBSCRIBERS 4

typedef void (*Handler)(int event);

int subscribe(Handler h);
int unsubscribe(Handler h);
void publish(int event);
```

In `events.c` implement a list of subscribers (no `malloc`, on a static array):

- `subscribe` — appends a handler and returns 0; if it is already there or there is no room — −1;
- `unsubscribe` — removes a handler and returns 0, **keeping the order** of the rest; if it is not there — −1;
- `publish` — calls every subscriber in subscription order.

A hidden program runs the commands `S name`, `U name`, `P event` and prints the results.

```
4
S log
S led
P 5
U log
```

Answer:

```
S log 0
S led 0
log 5
led 5
U log 0
```
