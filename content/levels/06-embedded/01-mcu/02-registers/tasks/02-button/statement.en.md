---
title: "A button and an LED"
---

While the B1 button (PC13) is pressed, the LD2 LED (PA5) must be on; released — off. A pressed button reads as **zero**
on PC13.

The program runs forever: turn on the clocks of ports A and C, make PA5 an output (PC13 is already an input after
reset) and in a loop read `GPIOC->IDR`, switching PA5 on or off through `BSRR`.

The system presses the button at given moments and checks that LD2 turns on and off no later than 400 cycles after
each press and release.
