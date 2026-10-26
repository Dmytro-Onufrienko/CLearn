#include "status.h"

constexpr uint16_t ARMED = 0b0000'0000'0000'0001;
constexpr uint16_t FAILSAFE = 0b0000'0000'0000'0010;
constexpr uint16_t RESERVED = 0b0000'0000'0000'1100;
constexpr uint16_t MODE = 0b0000'0000'1111'0000;
constexpr uint16_t BATTERY = 0b1111'1111'0000'0000;
constexpr unsigned MODE_SHIFT = 4;
constexpr unsigned BATTERY_SHIFT = 8;

bool decode_status(uint16_t word, Status *out) {
    if (out == nullptr || (word & RESERVED) != 0) return false;
    unsigned mode = (word & MODE) >> MODE_SHIFT;
    unsigned battery = (word & BATTERY) >> BATTERY_SHIFT;
    if (mode > 9 || battery > 100) return false;
    *out = (Status){ .armed = (word & ARMED) != 0, .failsafe = (word & FAILSAFE) != 0, .mode = mode, .battery = battery };
    return true;
}
