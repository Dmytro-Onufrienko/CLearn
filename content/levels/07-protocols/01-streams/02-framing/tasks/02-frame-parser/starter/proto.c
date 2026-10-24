#include "proto.h"

void parser_init(Parser *p) {
    p->state = WAIT_SYNC;
    p->errors = 0;
}

bool parser_feed(Parser *p, uint8_t b) {
    /* your code */
    return false;
}
