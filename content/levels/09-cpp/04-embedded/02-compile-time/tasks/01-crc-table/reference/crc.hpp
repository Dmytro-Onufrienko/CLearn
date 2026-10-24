#pragma once
#include <array>
#include <cstdint>
#include <span>

constexpr std::array<std::uint8_t, 256> make_crc8_table(std::uint8_t poly) {
    std::array<std::uint8_t, 256> table{};
    for (unsigned i = 0; i < 256; i++) {
        auto c = static_cast<std::uint8_t>(i);
        for (int b = 0; b < 8; b++) c = static_cast<std::uint8_t>(c & 0x80 ? (c << 1) ^ poly : c << 1);
        table[i] = c;
    }
    return table;
}

inline constexpr auto crc8_table = make_crc8_table(0x07);

constexpr std::uint8_t crc8(std::span<const std::uint8_t> data) {
    std::uint8_t crc = 0;
    for (std::uint8_t byte : data) crc = crc8_table[crc ^ byte];
    return crc;
}
