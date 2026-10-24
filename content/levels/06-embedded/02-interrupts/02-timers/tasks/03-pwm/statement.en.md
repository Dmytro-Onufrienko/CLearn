---
title: "PWM"
---

Set the brightness of LD2 with hardware PWM: a frequency of **1 kHz**, a duty cycle of **25 %**. PA5 is connected to
channel 1 of TIM2 through alternate function **AF2**.

- PA5 in alternate function mode (`MODER = 10`), the pin 5 field of `AFR[0]` = 2;
- TIM2: no prescaler, a period of 8000 cycles (`ARR`), `CCR1` for 25 %;
- channel 1 in PWM mode 1 (`OC1M = 110` in `CCMR1`), the output enabled (`CCER CC1E`), `EGR = UG`, start (`CEN`).

After the setup the processor has nothing to do: leave an empty endless loop (no `__WFI()` — there are no interrupts
here). The system measures the period and the high time on PA5.
