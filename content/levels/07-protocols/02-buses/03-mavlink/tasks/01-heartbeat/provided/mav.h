#ifndef MAV_H
#define MAV_H

#include <stddef.h>
#include <stdint.h>

#define MAV_STX 0xFE
#define MAV_HEARTBEAT 0
#define MAV_HEARTBEAT_LEN 9
#define MAV_HEARTBEAT_CRC_EXTRA 50

typedef struct {
    uint32_t custom_mode;
    uint8_t type, autopilot, base_mode, system_status;   /* mavlink_version is always 3 */
} Heartbeat;

/* Writes a MAVLink v1 HEARTBEAT frame (17 bytes) into out and returns its length. */
size_t pack_heartbeat(uint8_t out[17], const Heartbeat *hb, uint8_t seq, uint8_t sysid, uint8_t compid);

#endif
