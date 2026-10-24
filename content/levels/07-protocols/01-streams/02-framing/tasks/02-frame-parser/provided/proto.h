#ifndef PROTO_H
#define PROTO_H

#include <stdbool.h>
#include <stdint.h>

#define FRAME_SYNC 0xAA
#define FRAME_MAX 16

typedef enum { WAIT_SYNC, WAIT_LEN, WAIT_DATA, WAIT_SUM } ParserState;

typedef struct {
    ParserState state;
    uint8_t len, got, sum;
    uint8_t data[FRAME_MAX];
    uint32_t errors;
} Parser;

void parser_init(Parser *p);
/* true when a valid frame is complete: p->data[0 .. p->len). */
bool parser_feed(Parser *p, uint8_t b);

#endif
