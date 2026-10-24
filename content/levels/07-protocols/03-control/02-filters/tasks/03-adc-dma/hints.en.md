## Direction

The order: calibration before `ADEN`, then `ADEN` and `ADRDY`; DMA is configured and enabled before `ADSTART`.

## Key idea

In continuous mode the ADC starts the next conversion by itself, and DMA takes each result from `DR`; after 16 — `TCIF1`.

## Near solution

`DMA1_Channel1->CCR = DMA_CCR_MINC | DMA_CCR_PSIZE_0 | DMA_CCR_MSIZE_0 | DMA_CCR_EN; ADC1->CFGR1 |= ADC_CFGR1_DMAEN | ADC_CFGR1_CONT; ADC1->CR |= ADC_CR_ADSTART;`
