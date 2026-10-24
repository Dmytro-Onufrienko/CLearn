#include "mavparse.h"

void mav_init(MavParser *p) {
    p->state = 0;
    p->received = p->crc_errors = p->unknown = p->lost = 0;
    p->last_seq = -1;
}

bool mav_feed(MavParser *p, uint8_t b) {
    /* your code */
    return false;
}
