#ifndef PACKET_H
#define PACKET_H

#include <stdint.h>

typedef struct {
    uint8_t type, id, len;
    uint8_t data[8];
} Packet;

void send(const Packet *p);
void send_heartbeat(uint8_t id);
void send_reading(uint8_t id, uint8_t value);

#endif
