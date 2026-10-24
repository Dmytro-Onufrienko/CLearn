#include <stdint.h>

extern uint32_t __data_lma, __data_start, __data_end, __bss_start, __bss_end;

void init_memory(void) {
    /* copy .data from flash to RAM, zero .bss */
}
