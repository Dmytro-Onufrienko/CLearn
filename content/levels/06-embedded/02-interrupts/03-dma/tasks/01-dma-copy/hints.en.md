## Direction

A channel is configured while `EN` = 0: first `CCR = 0`, then the addresses and the count, and only last `CCR` with `EN`.

## Key idea

`CCR = DMA_CCR_MEM2MEM | DMA_CCR_PSIZE_1 | DMA_CCR_MSIZE_1 | DMA_CCR_PINC | DMA_CCR_MINC | DMA_CCR_EN`.

## Near solution

`while (!(DMA1->ISR & DMA_ISR_TCIF1)) {}` — and return. `memcpy` will not do: the hidden program checks the DMA flags.
