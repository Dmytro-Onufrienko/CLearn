---
title: "An LED through registers"
---

Blink the LD2 LED (PA5) **three times** and end the program, working only with registers:

- turn on the port A clock (`RCC->AHBENR`);
- make PA5 an output (`GPIOA->MODER`, the field of pin 5 = `01`) without touching other pins;
- switch PA5 on and off through `GPIOA->BSRR`;
- hold each state for at least 1000 cycles (an empty loop with a `volatile` counter).

The system checks the state of PA5 over time: `1 0 1 0 1 0`.
