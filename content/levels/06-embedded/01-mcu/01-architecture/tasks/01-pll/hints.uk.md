## Напрям

Поля в `RCC->CFGR` міняй через маску: спершу очисти `RCC_CFGR_PLLSRC | RCC_CFGR_PLLMUL`, потім встав `RCC_CFGR_PLLSRC_HSI_DIV2 | RCC_CFGR_PLLMUL12`.

## Ключова ідея

Порядок важливий: затримка флешу → PLL увімкнено й готовий → перемикання `SW` → очікування `SWS`. Увімкнений PLL ще не означає, що ядро від нього працює.

## Майже рішення

`RCC->CFGR = (RCC->CFGR & ~RCC_CFGR_SW) | RCC_CFGR_SW_PLL; while ((RCC->CFGR & RCC_CFGR_SWS) != RCC_CFGR_SWS_PLL) {}`
