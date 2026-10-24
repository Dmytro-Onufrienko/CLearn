#include <stdint.h>

extern uint32_t __data_lma, __data_start, __data_end, __bss_start, __bss_end;

void init_memory(void) {
    for (uint32_t *dst = &__bss_start; dst < &__bss_end;) *dst++ = 0;
}
