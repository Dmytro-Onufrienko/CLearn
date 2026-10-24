#include "proto.h"

void parser_init(Parser *p) {
    p->state = WAIT_SYNC;
    p->errors = 0;
}

bool parser_feed(Parser *p, uint8_t b) {
    switch (p->state) {
    case WAIT_SYNC:
        if (b == FRAME_SYNC) p->state = WAIT_LEN;
        return false;
    case WAIT_LEN:
        if (b >= 1 && b <= FRAME_MAX) {
            p->len = b;
            p->got = 0;
            p->sum = b;
            p->state = WAIT_DATA;
        } else {
            p->errors++;
            p->state = b == FRAME_SYNC ? WAIT_LEN : WAIT_SYNC;
        }
        return false;
    case WAIT_DATA:
        p->data[p->got++] = b;
        p->sum = (uint8_t)(p->sum + b);
        if (p->got == p->len) p->state = WAIT_SUM;
        return false;
    case WAIT_SUM:
        p->state = WAIT_SYNC;
        if (b == p->sum) return true;
        p->errors++;
        return false;
    }
    return false;
}
