## Direction

A transaction: `I2C1->CR2 = (addr << 1) | [RD_WRN] | (n << I2C_CR2_NBYTES_Pos) | I2C_CR2_AUTOEND | I2C_CR2_START;`, then the bytes and a wait for `STOPF`.

## Key idea

Both bytes are needed: the high one is whole degrees, the low one the fraction (1/256). Assemble `(int16_t)((msb << 8) | lsb)` — the sign survives for negative temperatures.

## Near solution

Before each `TXDR` wait for `TXIS`, before each `RXDR` for `RXNE`; at the end `STOPF` and `I2C1->ICR = I2C_ICR_STOPCF`.
