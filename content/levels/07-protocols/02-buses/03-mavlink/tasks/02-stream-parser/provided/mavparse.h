#ifndef MAVPARSE_H
#define MAVPARSE_H

#include <stdbool.h>
#include <stdint.h>

#define MAV_STX 0xFE

typedef struct {
    uint8_t len, seq, sysid, compid, msgid;
    uint8_t payload[255];
} MavMessage;

typedef struct {
    /* the parser's own state: use these as you like */
    uint8_t state, got;
    uint16_t crc;
    uint8_t crc_lo;
    MavMessage msg;
    /* statistics */
    uint32_t received, crc_errors, unknown, lost;
    int last_seq;   /* -1 before the first accepted message */
} MavParser;

void mav_init(MavParser *p);
/* true when a valid known message is complete in p->msg. */
bool mav_feed(MavParser *p, uint8_t b);

#endif
