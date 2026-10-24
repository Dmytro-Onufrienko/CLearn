---
title: "Hello over UART"
---

The board's console is USART2 (already set up at 115200 baud). In `uart.c` write `void uart_puts(const char *s)` that
sends a string and a newline `'\n'` **without** `printf`/`puts`: for each byte wait for the `TXE` flag in
`USART2->ISR` and write the byte into `USART2->TDR`.

A hidden program reads lines and passes them to `uart_puts`.

```
2
Sokil-7 online
battery 87%
```

Answer:

```
Sokil-7 online
battery 87%
```
