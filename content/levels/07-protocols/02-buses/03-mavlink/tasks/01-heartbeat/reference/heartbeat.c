#include "mav.h"

static uint16_t crc_accumulate(uint8_t b, uint16_t crc) {
    uint8_t tmp = (uint8_t)(b ^ (crc & 0xFF));
    tmp ^= (uint8_t)(tmp << 4);
    return (uint16_t)((crc >> 8) ^ (tmp << 8) ^ (tmp << 3) ^ (tmp >> 4));
}

size_t pack_heartbeat(uint8_t out[17], const Heartbeat *hb, uint8_t seq, uint8_t sysid, uint8_t compid) {
    size_t n = 0;
    out[n++] = MAV_STX;
    out[n++] = MAV_HEARTBEAT_LEN;
    out[n++] = seq;
    out[n++] = sysid;
    out[n++] = compid;
    out[n++] = MAV_HEARTBEAT;
    for (int i = 0; i < 4; i++) out[n++] = (uint8_t)(hb->custom_mode >> (8 * i));
    out[n++] = hb->type;
    out[n++] = hb->autopilot;
    out[n++] = hb->base_mode;
    out[n++] = hb->system_status;
    out[n++] = 3;
    uint16_t crc = 0xFFFF;
    for (size_t i = 1; i < n; i++) crc = crc_accumulate(out[i], crc);
    crc = crc_accumulate(MAV_HEARTBEAT_CRC_EXTRA, crc);
    out[n++] = (uint8_t)crc;
    out[n++] = (uint8_t)(crc >> 8);
    return n;
}
