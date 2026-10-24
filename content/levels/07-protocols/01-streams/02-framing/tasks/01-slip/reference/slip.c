#include "slip.h"

void slip_init(SlipDecoder *d) {
    d->len = 0;
    d->escaped = d->broken = false;
}

int slip_feed(SlipDecoder *d, uint8_t b) {
    if (b == SLIP_END) {
        int result = d->broken ? -1 : (int)d->len;
        d->len = 0;
        d->escaped = d->broken = false;
        return result;
    }
    if (d->broken) return 0;
    if (d->escaped) {
        d->escaped = false;
        if (b == SLIP_ESC_END) b = SLIP_END;
        else if (b == SLIP_ESC_ESC) b = SLIP_ESC;
        else {
            d->broken = true;
            return 0;
        }
    } else if (b == SLIP_ESC) {
        d->escaped = true;
        return 0;
    }
    if (d->len == SLIP_MAX) {
        d->broken = true;
        return 0;
    }
    d->buf[d->len++] = b;
    return 0;
}
