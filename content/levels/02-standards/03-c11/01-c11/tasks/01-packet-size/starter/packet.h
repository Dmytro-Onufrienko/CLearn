#ifndef PACKET_H
#define PACKET_H

#include <stddef.h>
#include <stdint.h>

typedef struct {
    uint8_t type;
    uint32_t timestamp;
    uint8_t flags;
    int16_t value;
    uint16_t seq;
    uint16_t crc;
} TelemetryPacket;

_Static_assert(sizeof(TelemetryPacket) == 12, "TelemetryPacket must be 12 bytes");

#endif
