#include <stdint.h>
#include <stdio.h>

void fault_report(const uint32_t frame[8], uint32_t exc_return) {
    printf("fault pc=%08lx lr=%08lx exception %lu stack %s %s\n", (unsigned long)frame[6], (unsigned long)(frame[5] & ~1u),
           (unsigned long)(frame[7] & 0x3Fu), (exc_return & 4u) ? "PSP" : "MSP", (frame[7] >> 24 & 1u) ? "thumb" : "no-thumb");
}
