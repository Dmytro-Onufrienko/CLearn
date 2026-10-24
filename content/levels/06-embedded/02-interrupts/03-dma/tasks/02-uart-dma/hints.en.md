## Direction

Without `USART_CR3_DMAT` the USART does not ask DMA for bytes, and the channel waits forever.

## Key idea

Clearing channel 4's flags: `DMA1->IFCR = DMA_IFCR_CGIF4;` — otherwise after the first transfer `TCIF4` is already set, and `busy` returns `false` at once.

## Near solution

`DMA1_Channel4->CCR = DMA_CCR_DIR | DMA_CCR_MINC | DMA_CCR_EN;` (8 bits on both sides is the default); `busy`: `(DMA1_Channel4->CCR & DMA_CCR_EN) && !(DMA1->ISR & DMA_ISR_TCIF4)`.
