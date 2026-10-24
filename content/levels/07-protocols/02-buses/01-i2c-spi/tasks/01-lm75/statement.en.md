---
title: "Temperature from an LM75"
---

In `lm75.c` write `int lm75_read_centi(void)` that reads the LM75 sensor on the I2C1 bus (address **0x48**) and returns
the temperature in hundredths of a degree.

- turn on the `I2C1` clock and the block itself (`I2C1->CR1 = I2C_CR1_PE`);
- write register pointer 0 (a 1-byte write transaction), then read 2 bytes;
- the value is a signed 16-bit number, high byte first, in °C × 256: hundredths = `raw · 100 / 256` (integer
  division).

A hidden program prints the result. For 36.75 °C the answer is:

```
36.75 C
```
