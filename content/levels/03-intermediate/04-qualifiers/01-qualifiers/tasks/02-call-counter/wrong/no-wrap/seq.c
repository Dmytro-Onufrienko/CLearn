#include <stdint.h>

uint16_t next_seq(void) {
    static uint16_t seq;
    return ++seq;
}
