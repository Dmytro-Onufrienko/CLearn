---
title: "Output to the UART through DMA"
---

In `uart_dma.c` write:

```c
void uart_dma_send(const char *s, uint16_t n);   /* start sending n bytes, return at once */
bool uart_dma_busy(void);                        /* true while the transfer is in progress */
```

The transfer goes through **DMA1 channel 4** into `USART2->TDR` (USART2 is already set up as the console):

- the DMA1 clock, DMA requests for USART2 transmission: `USART2->CR3 |= USART_CR3_DMAT`;
- before each transfer turn the channel off, clear its flags (`DMA1->IFCR`), set `CPAR = &USART2->TDR`, `CMAR = s`,
  `CNDTR = n`, the memory-to-peripheral direction (`DIR`), memory address increment (`MINC`), and turn it on (`EN`);
- `uart_dma_busy` means the channel is on and the `TCIF4` flag is not set yet.

A hidden program sends two lines one after another and checks the DMA flags.

Answer:

```
telemetry frame 1
telemetry frame 2
dma 1, channel memory 1
```
