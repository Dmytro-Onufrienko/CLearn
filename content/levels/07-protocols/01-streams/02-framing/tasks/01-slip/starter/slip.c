#include "slip.h"

void slip_init(SlipDecoder *d) {
    d->len = 0;
    d->escaped = d->broken = false;
}

int slip_feed(SlipDecoder *d, uint8_t b) {
    /* your code */
    return 0;
}
