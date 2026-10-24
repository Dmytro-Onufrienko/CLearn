## Direction

`TXE` (transmit data register empty) means the next byte can be written into `TDR`.

## Key idea

A separate function for one character: `while (!(USART2->ISR & USART_ISR_TXE)) {} USART2->TDR = (uint8_t)c;`.

## Near solution

A loop over the string, then the same call for `'\n'`. The port is USART2: USART1 goes nowhere on this board.
