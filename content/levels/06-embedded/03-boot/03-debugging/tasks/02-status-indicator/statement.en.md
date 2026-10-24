---
title: "A drone status indicator"
---

The level's capstone task. The LD2 LED shows the drone's mode, and the B1 button cycles through the modes:

| Mode | LD2 (1 kHz PWM on PA5, TIM2_CH1, AF2) |
|---|---|
| `IDLE` (after start) | off, 0 % duty |
| `READY` | 25 % |
| `ALARM` | 75 % |

- **A press** is a falling edge on PC13 through an EXTI **interrupt**. The button bounces: a press counts only if it is
  still pressed **5 ms** after the edge. Time comes from **SysTick** at 1 ms; no delay loops.
- After each mode change send the line `mode READY` (`mode ALARM`, `mode IDLE`) to the console **through DMA**
  (channel 4, USART2), without blocking the processor during the transfer.
- Between events the core sleeps in `__WFI()`.

The system presses the button (including short 0.1 ms "bounces"), checks the console lines and the share of time LD2 is
on in each mode.

For presses at 20, 100 and 170 ms and a bounce at 70 ms the answer is:

```
mode READY
mode ALARM
mode IDLE
```
