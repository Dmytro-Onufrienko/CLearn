---
title: "Blinking with a timer"
---

Toggle LD2 (PA5) every **2 ms** from a TIM6 interrupt, and sleep in `__WFI()` between interrupts.

- `RCC_APB1ENR_TIM6EN`, a counting rate of 1 MHz (`PSC`), a period of 2000 counts (`ARR`), `EGR = UG`;
- the update interrupt: `TIM6->DIER = TIM_DIER_UIE`, `NVIC_EnableIRQ(TIM6_DAC_IRQn)`;
- the `TIM6_DAC_IRQHandler` handler clears `UIF` in `TIM6->SR` and toggles PA5.

The core runs at 8 MHz. The system checks that the gaps between toggles are 16 000 cycles.
