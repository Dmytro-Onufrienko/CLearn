#include <stdint.h>

extern uint32_t __data_lma, __data_start, __data_end, __bss_start, __bss_end;

void init_memory(void) {
    const uint32_t *src = &__data_lma;
    uint32_t *dst = &__data_start;
    while (dst < &__data_end) *dst++ = *src++;
    for (dst = &__bss_start; dst < &__bss_end;) *dst++ = 0;
}
