#include <stdint.h>
#include "stm32f0xx.h"

static volatile uint32_t ticks;

void SysTick_Handler(void) {
    ticks++;
}

void ticks_init(void) {
    SysTick_Config(SystemCoreClock / 1000);
}

uint32_t millis(void) {
    return ticks;
}

void delay_ms(uint32_t ms) {
    uint32_t start = ticks;
    while (ticks - start < ms) __WFI();
}
