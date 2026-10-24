#ifndef PACKET_H
#define PACKET_H

#include <stdint.h>

typedef struct {
    uint8_t type;
    uint32_t timestamp;
    uint8_t flags;
    int16_t value;
    uint16_t seq;
    uint16_t crc;
} TelemetryPacket;

#endif
