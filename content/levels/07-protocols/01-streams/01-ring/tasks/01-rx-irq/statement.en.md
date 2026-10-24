---
title: "Receiving commands through an interrupt"
---

A ground station sends commands to the console (USART2), one per line (up to 47 characters). Receive them **in an
interrupt** into a 64-byte ring buffer, and in the main loop assemble lines and print `> line` for each.

- `USART2->CR1 |= USART_CR1_RXNEIE;` and `NVIC_EnableIRQ(USART2_IRQn);`;
- `USART2_IRQHandler` reads `USART2->RDR` and puts the byte into the buffer (if there is room);
- the main loop takes bytes, prints the line on `'\n'` and sleeps in `__WFI()` between events.

```
arm
throttle 40
```

Answer:

```
> arm
> throttle 40
```
