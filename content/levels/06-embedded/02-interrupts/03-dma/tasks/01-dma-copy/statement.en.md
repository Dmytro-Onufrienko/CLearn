---
title: "Copying memory with DMA"
---

In `dma.c` write `void dma_copy(uint32_t *dst, const uint32_t *src, uint16_t n)` that copies n 32-bit words through
**DMA1 channel 1** in memory-to-memory mode and waits for the end of the transfer:

- the `RCC_AHBENR_DMA1EN` clock;
- `CPAR` is the source, `CMAR` the destination, `CNDTR` is n (in `MEM2MEM` mode with `DIR = 0` the "peripheral" side
  is the source);
- 32-bit sizes on both sides (`PSIZE_1`, `MSIZE_1`), both addresses incrementing, `MEM2MEM`, `EN`;
- wait for `DMA_ISR_TCIF1`. Do not clear the flag: the hidden program checks it.

Answer:

```
copied 1, tc 1, left 0
```
