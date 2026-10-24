---
title: "Привіт через UART"
---

Консоль плати — USART2 (вже налаштований на 115200 бод). Напиши у `uart.c` функцію `void uart_puts(const char *s)`,
що надсилає рядок і перевід рядка `'\n'` **без** `printf`/`puts`: для кожного байта дочекайся прапорця `TXE` у
`USART2->ISR` і запиши байт у `USART2->TDR`.

Прихована програма читає рядки й передає їх у `uart_puts`.

```
2
Sokil-7 online
battery 87%
```

Відповідь:

```
Sokil-7 online
battery 87%
```
