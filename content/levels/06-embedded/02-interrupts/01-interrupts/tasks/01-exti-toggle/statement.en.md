---
title: "A button through an interrupt"
---

Every press of the B1 button (PC13) must **toggle** the LD2 LED (PA5). No polling: between presses the core sleeps in
`__WFI()`.

Set up:

- the GPIOA, GPIOC and SYSCFG clocks (`RCC_APB2ENR_SYSCFGCOMPEN`), PA5 as an output;
- EXTI line 13 on port C (`SYSCFG->EXTICR[3]`), the falling edge (`EXTI->FTSR`), enabled (`EXTI->IMR`);
- `NVIC_EnableIRQ(EXTI4_15_IRQn)` and an `EXTI4_15_IRQHandler` that clears the flag and toggles PA5.

The system checks that LD2 toggles exactly once per press and no later than 800 cycles after it.
