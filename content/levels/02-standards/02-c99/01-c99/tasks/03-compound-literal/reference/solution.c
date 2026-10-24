#include "packet.h"

void send_heartbeat(uint8_t id) {
    send(&(Packet){ .type = 1, .id = id });
}

void send_reading(uint8_t id, uint8_t value) {
    send(&(Packet){ .type = 2, .id = id, .len = 1, .data = { value } });
}
