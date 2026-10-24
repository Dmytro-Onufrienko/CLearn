## Напрям

Канал налаштовують, поки `EN` = 0: спершу `CCR = 0`, потім адреси й лічильник, і лише останнім — `CCR` з `EN`.

## Ключова ідея

`CCR = DMA_CCR_MEM2MEM | DMA_CCR_PSIZE_1 | DMA_CCR_MSIZE_1 | DMA_CCR_PINC | DMA_CCR_MINC | DMA_CCR_EN`.

## Майже рішення

`while (!(DMA1->ISR & DMA_ISR_TCIF1)) {}` — і повернутися. `memcpy` не підходить: прихована програма перевіряє прапорці DMA.
