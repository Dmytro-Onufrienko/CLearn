#include <stdint.h>

uint16_t next_seq(void) {
    static uint16_t seq;
    if (++seq == 0) seq = 1;
    return seq;
}
