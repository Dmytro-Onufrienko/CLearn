---
title: "Pin modes"
---

In `pins.c` write `void pins_init(void)` that configures port A:

| Pin | `MODER` | `PUPDR` |
|---|---|---|
| PA5 | output (`01`) | unchanged |
| PA6 | output (`01`) | unchanged |
| PA7 | alternate function (`10`) | unchanged |
| PA8 | input (`00`) | pull-up (`01`) |

All other fields stay **unchanged**: PA2/PA3 are the USART2 console, PA13/PA14 the debug interface. Old values are
left in the registers before the call, so each field must be cleared first.

A hidden program prints `MODER` and `PUPDR`.

Answer:

```
MODER 280094a0
PUPDR 24010000
```
