#include <stdio.h>
#include "stm32f0xx.h"

void clock_init(void);

/* The system clock as the RCC registers describe it. */
static unsigned long sysclk(void) {
    uint32_t cfgr = RCC->CFGR;
    switch (cfgr & RCC_CFGR_SWS) {
    case RCC_CFGR_SWS_HSI:
    case RCC_CFGR_SWS_HSE:
        return 8000000ul;
    case RCC_CFGR_SWS_PLL: {
        unsigned long mul = ((cfgr & RCC_CFGR_PLLMUL) >> 18) + 2;
        unsigned long div = (RCC->CFGR2 & RCC_CFGR2_PREDIV) + 1;
        if (mul > 16) mul = 16;
        switch (cfgr & RCC_CFGR_PLLSRC) {
        case RCC_CFGR_PLLSRC_HSI_DIV2: return 4000000ul * mul;
        case RCC_CFGR_PLLSRC_HSI48_PREDIV: return 48000000ul / div * mul;
        default: return 8000000ul / div * mul;
        }
    }
    default:
        return 48000000ul;
    }
}

int main(void) {
    clock_init();
    printf("SYSCLK %lu Hz, flash latency %lu\n", sysclk(), (unsigned long)(FLASH->ACR & FLASH_ACR_LATENCY));
    return 0;
}
