#ifndef PACKET_H
#define PACKET_H

#include <stddef.h>
#include <stdint.h>

typedef struct {
    uint8_t type;
    uint8_t flags;
    uint16_t seq;
    uint32_t timestamp;
    int16_t value;
    uint16_t crc;
} TelemetryPacket;

_Static_assert(sizeof(TelemetryPacket) == 12, "TelemetryPacket must be 12 bytes");
_Static_assert(offsetof(TelemetryPacket, flags) == 1, "flags offset");
_Static_assert(offsetof(TelemetryPacket, seq) == 2, "seq offset");
_Static_assert(offsetof(TelemetryPacket, timestamp) == 4, "timestamp offset");
_Static_assert(offsetof(TelemetryPacket, value) == 8, "value offset");
_Static_assert(offsetof(TelemetryPacket, crc) == 10, "crc offset");

#endif
