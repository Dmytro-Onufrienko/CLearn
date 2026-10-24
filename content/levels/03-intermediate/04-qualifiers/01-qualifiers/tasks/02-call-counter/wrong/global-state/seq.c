#include <stdint.h>

uint16_t seq;

uint16_t next_seq(void) {
    if (++seq == 0) seq = 1;
    return seq;
}
