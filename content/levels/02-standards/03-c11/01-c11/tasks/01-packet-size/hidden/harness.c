#include <stddef.h>
#include <stdio.h>
#include <clearn.h>

#include "packet.h"

int main(void) {
    clearn_measure_begin();
    printf("size %zu\n", sizeof(TelemetryPacket));
    printf("type %zu flags %zu seq %zu timestamp %zu value %zu crc %zu\n", offsetof(TelemetryPacket, type), offsetof(TelemetryPacket, flags),
           offsetof(TelemetryPacket, seq), offsetof(TelemetryPacket, timestamp), offsetof(TelemetryPacket, value), offsetof(TelemetryPacket, crc));
    clearn_measure_end();
    return 0;
}
