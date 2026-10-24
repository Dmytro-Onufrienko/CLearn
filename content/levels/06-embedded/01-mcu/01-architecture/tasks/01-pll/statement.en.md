---
title: "48 MHz clock"
---

After reset the STM32F072 runs from the 8 MHz HSI. In `clock.c` write `void clock_init(void)` that moves the core to
**48 MHz** from the PLL:

1. one flash wait state: the `LATENCY` field of `FLASH->ACR` = 1;
2. the PLL source is `HSI/2`, the multiplier ×12 (`RCC->CFGR`: `PLLSRC`, `PLLMUL`);
3. turn the PLL on (`RCC_CR_PLLON`) and wait for `RCC_CR_PLLRDY`;
4. switch the system clock to the PLL (`SW`) and wait until `SWS` shows the PLL.

A hidden program calls `clock_init` and computes the frequency from the RCC registers.

Answer:

```
SYSCLK 48000000 Hz, flash latency 1
```
