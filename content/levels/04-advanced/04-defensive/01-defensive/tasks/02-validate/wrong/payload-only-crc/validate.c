#include "packet.h"

int validate(const uint8_t *p, size_t n) {
    if (n < 5) return PKT_TOO_SHORT;
    if (p[0] != 0xAA) return PKT_BAD_SYNC;
    if (p[1] < 1 || p[1] > 5) return PKT_BAD_TYPE;
    size_t len = (size_t)p[2] << 8 | p[3];
    if (n != 5 + len) return PKT_BAD_LENGTH;
    uint8_t crc = 0;
    for (size_t i = 4; i + 1 < n; i++) crc ^= p[i];
    return crc == p[n - 1] ? PKT_OK : PKT_BAD_CRC;
}
