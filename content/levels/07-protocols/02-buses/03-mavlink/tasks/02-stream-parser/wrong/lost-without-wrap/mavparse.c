#include "mavparse.h"

enum { STX, LEN, SEQ, SYS, COMP, MSG, PAYLOAD, CRC1, CRC2 };

static uint16_t crc_accumulate(uint8_t b, uint16_t crc) {
    uint8_t tmp = (uint8_t)(b ^ (crc & 0xFF));
    tmp ^= (uint8_t)(tmp << 4);
    return (uint16_t)((crc >> 8) ^ (tmp << 8) ^ (tmp << 3) ^ (tmp >> 4));
}

/* CRC_EXTRA and length of the known messages; -1 for unknown ones. */
static int extra_of(uint8_t msgid, uint8_t *len) {
    switch (msgid) {
    case 0: *len = 9; return 50;
    case 1: *len = 31; return 124;
    default: return -1;
    }
}

void mav_init(MavParser *p) {
    p->state = STX;
    p->received = p->crc_errors = p->unknown = p->lost = 0;
    p->last_seq = -1;
}

bool mav_feed(MavParser *p, uint8_t b) {
    switch (p->state) {
    case STX:
        if (b == MAV_STX) {
            p->state = LEN;
            p->crc = 0xFFFF;
        }
        return false;
    case LEN: p->msg.len = b; p->crc = crc_accumulate(b, p->crc); p->state = SEQ; return false;
    case SEQ: p->msg.seq = b; p->crc = crc_accumulate(b, p->crc); p->state = SYS; return false;
    case SYS: p->msg.sysid = b; p->crc = crc_accumulate(b, p->crc); p->state = COMP; return false;
    case COMP: p->msg.compid = b; p->crc = crc_accumulate(b, p->crc); p->state = MSG; return false;
    case MSG:
        p->msg.msgid = b;
        p->crc = crc_accumulate(b, p->crc);
        p->got = 0;
        p->state = p->msg.len ? PAYLOAD : CRC1;
        return false;
    case PAYLOAD:
        p->msg.payload[p->got++] = b;
        p->crc = crc_accumulate(b, p->crc);
        if (p->got == p->msg.len) p->state = CRC1;
        return false;
    case CRC1: p->crc_lo = b; p->state = CRC2; return false;
    case CRC2: {
        p->state = STX;
        uint8_t len;
        int extra = extra_of(p->msg.msgid, &len);
        if (extra < 0) {
            p->unknown++;
            return false;
        }
        uint16_t crc = crc_accumulate((uint8_t)extra, p->crc);
        if (len != p->msg.len || crc != (uint16_t)(p->crc_lo | b << 8)) {
            p->crc_errors++;
            return false;
        }
        if (p->last_seq >= 0 && p->msg.seq > p->last_seq) p->lost += (uint32_t)(p->msg.seq - p->last_seq - 1);
        p->last_seq = p->msg.seq;
        p->received++;
        return true;
    }
    }
    return false;
}
