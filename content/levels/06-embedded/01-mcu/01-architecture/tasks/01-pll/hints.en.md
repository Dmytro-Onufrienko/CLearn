## Direction

Change fields in `RCC->CFGR` through a mask: first clear `RCC_CFGR_PLLSRC | RCC_CFGR_PLLMUL`, then put in `RCC_CFGR_PLLSRC_HSI_DIV2 | RCC_CFGR_PLLMUL12`.

## Key idea

The order matters: flash wait state → the PLL on and ready → switch `SW` → wait for `SWS`. A PLL that is on does not yet mean the core runs from it.

## Near solution

`RCC->CFGR = (RCC->CFGR & ~RCC_CFGR_SW) | RCC_CFGR_SW_PLL; while ((RCC->CFGR & RCC_CFGR_SWS) != RCC_CFGR_SWS_PLL) {}`
