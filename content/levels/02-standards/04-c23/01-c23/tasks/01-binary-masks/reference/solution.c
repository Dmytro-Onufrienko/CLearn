#include <stdint.h>

constexpr uint8_t ARMED = 0b0000'0001;
constexpr uint8_t GPS_FIX = 0b0000'1000;
constexpr uint8_t MODE = 0b0111'0000;

uint8_t pack_status(bool armed, bool gps_fix, unsigned mode) {
    return (uint8_t)((armed ? ARMED : 0) | (gps_fix ? GPS_FIX : 0) | ((mode << 4) & MODE));
}
