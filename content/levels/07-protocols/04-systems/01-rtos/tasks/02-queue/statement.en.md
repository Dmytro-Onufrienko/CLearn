---
title: "A queue between tasks"
---

The header `queue.h` (do not change it) describes a queue of `Msg` messages of `QUEUE_LEN` items and the functions:

```c
void queue_init(Queue *q);
bool queue_send_from_isr(Queue *q, const Msg *m);            /* false when full */
bool queue_receive(Queue *q, Msg *m, uint32_t timeout_ms);   /* false after timeout_ms without a message */
```

`queue_send_from_isr` is called from an interrupt, `queue_receive` from the main loop. Receiving **waits** for a
message, sleeping in `__WFI()`, but no longer than `timeout_ms`: if `millis() − start ≥ timeout_ms` and the queue is
still empty, it returns `false`. The program provides `millis()`.

A hidden program sends a message every N ms from the SysTick interrupt, and the main loop prints what it receives and
the moment of the timeout. The input is `period count timeout`.

```
3 2 10
```

Answer:

```
sensor 0 value -20 at 3
sensor 1 value -13 at 6
timeout at 16
```
