## Напрям

Порядок: калібрування до `ADEN`, потім `ADEN` і `ADRDY`; DMA налаштовується й вмикається до `ADSTART`.

## Ключова ідея

У безперервному режимі АЦП сам починає наступне перетворення, а DMA забирає кожен результат з `DR`; після 16 — `TCIF1`.

## Майже рішення

`DMA1_Channel1->CCR = DMA_CCR_MINC | DMA_CCR_PSIZE_0 | DMA_CCR_MSIZE_0 | DMA_CCR_EN; ADC1->CFGR1 |= ADC_CFGR1_DMAEN | ADC_CFGR1_CONT; ADC1->CR |= ADC_CR_ADSTART;`
