---
title: "Вивід у UART через DMA"
---

Напиши у `uart_dma.c`:

```c
void uart_dma_send(const char *s, uint16_t n);   /* start sending n bytes, return at once */
bool uart_dma_busy(void);                        /* true while the transfer is in progress */
```

Передача — **каналом 4 DMA1** у `USART2->TDR` (USART2 уже налаштований як консоль):

- тактування DMA1, дозвіл запитів DMA для передачі в USART2: `USART2->CR3 |= USART_CR3_DMAT`;
- перед кожною передачею вимкни канал, скинь його прапорці (`DMA1->IFCR`), задай `CPAR = &USART2->TDR`, `CMAR = s`,
  `CNDTR = n`, напрям пам'ять→периферія (`DIR`), збільшення адреси пам'яті (`MINC`), і увімкни (`EN`);
- `uart_dma_busy` — канал увімкнений і прапорець `TCIF4` ще не встановлений.

Прихована програма надсилає два рядки один за одним і перевіряє прапорці DMA.

Відповідь:

```
telemetry frame 1
telemetry frame 2
dma 1, channel memory 1
```
