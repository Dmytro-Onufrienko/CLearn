---
title: "Your own startup code"
---

This task's startup code fills RAM with garbage (`0xA5A5A5A5`) after reset, as on a real chip after power-on, and calls
your `void init_memory(void)` from `memory.c`. It must prepare memory for C:

- copy `.data`: words from `__data_lma` (flash) to `__data_start … __data_end` (RAM);
- zero `.bss`: `__bss_start … __bss_end`.

The symbols are defined by the linker script; declare them as `extern uint32_t __data_lma, …;` and work with their
addresses.

A hidden program prints initialized and zero globals.

Answer:

```
42 1 2 3 4 00000000 1
```
