---
title: "Counting presses"
---

Count presses of the B1 button in an interrupt and report from the main loop: every time the counter changes, print
`press N`. The handler only increments a `volatile` counter and clears the flag — no `printf` in the handler.

A press is a falling edge on PC13 (EXTI line 13, port C). Between events the core sleeps in `__WFI()`.

Three presses — the answer:

```
press 1
press 2
press 3
```
