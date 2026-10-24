#include <stdbool.h>
#include <stdint.h>

void pack_status(uint8_t data[8], uint16_t speed, int16_t altitude, uint8_t mode, bool armed) {
    uint64_t v = (uint64_t)(speed & 0xFFFu) | (uint64_t)((uint16_t)altitude & 0x1FFFu) << 12 | (uint64_t)(mode & 7u) << 25 | (uint64_t)(armed ? 1u : 0u) << 28;
    for (int i = 0; i < 8; i++) data[i] = (uint8_t)(v >> (8 * i));
}
