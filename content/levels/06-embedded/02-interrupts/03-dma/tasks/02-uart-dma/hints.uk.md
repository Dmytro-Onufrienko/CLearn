## Напрям

Без `USART_CR3_DMAT` USART не просить DMA про байти, і канал чекає вічно.

## Ключова ідея

Скидання прапорців каналу 4: `DMA1->IFCR = DMA_IFCR_CGIF4;` — інакше після першої передачі `TCIF4` уже стоїть, і `busy` одразу поверне `false`.

## Майже рішення

`DMA1_Channel4->CCR = DMA_CCR_DIR | DMA_CCR_MINC | DMA_CCR_EN;` (8 біт з обох боків — значення за замовчуванням); `busy`: `(DMA1_Channel4->CCR & DMA_CCR_EN) && !(DMA1->ISR & DMA_ISR_TCIF4)`.
