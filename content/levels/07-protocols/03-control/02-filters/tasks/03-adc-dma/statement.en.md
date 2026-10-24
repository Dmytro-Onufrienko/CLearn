---
title: "The ADC through DMA"
---

A voltage sensor is connected to ADC channel 0. Collect **16 measurements** of channel 0 through DMA (DMA1 channel 1)
without the processor, compute the average and print:

```
avg СЕРЕДНЄ, НАПРУГА mV
```

(the average and the voltage), where the average is an integer and the voltage = `average · 3300 / 4095` (integer
division, a 3.3 V reference).

- The ADC: the clock, calibration (`ADCAL`), enable (`ADEN`, wait for `ADRDY`), channel 0 (`CHSELR`);
- DMA: `CPAR = &ADC1->DR`, a buffer of 16 `uint16_t`, 16-bit sizes (`PSIZE_0`, `MSIZE_0`), memory address increment;
- continuous mode with DMA (`CFGR1`: `CONT`, `DMAEN`), `ADSTART`, wait for `TCIF1`.

For measurements 1000, 1100, 1200 (the last one repeats) the answer is `avg 1181, 951 mV`.
