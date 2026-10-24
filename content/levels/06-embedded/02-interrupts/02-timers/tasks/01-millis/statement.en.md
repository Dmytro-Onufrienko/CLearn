---
title: "A millisecond clock"
---

In `time.c` write three functions based on SysTick:

```c
void ticks_init(void);        /* SysTick every 1 ms */
uint32_t millis(void);        /* milliseconds since ticks_init */
void delay_ms(uint32_t ms);   /* sleep at least ms - 1 and at most ms + 1 milliseconds */
```

and a `SysTick_Handler` that counts milliseconds. `delay_ms` does not spin an empty loop but sleeps (`__WFI()`)
between ticks. The core frequency is `SystemCoreClock` (8 MHz).

A hidden program toggles LD2 four times with `delay_ms(5)` between toggles; the system checks the gaps on the pin.

Answer:

```
millis in range 1
```
