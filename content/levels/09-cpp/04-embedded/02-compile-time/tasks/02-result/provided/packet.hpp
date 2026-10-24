#pragma once
#include <array>
#include <cstdint>
#include <span>

#include "result.hpp"

enum class Error { TooShort, BadHeader, BadLength, BadChecksum };

struct Packet {
    std::uint8_t type;
    std::uint8_t len;
    std::array<std::uint8_t, 16> payload;
};

// 0xFE, len, type, len payload bytes, checksum = (len + type + payload) mod 256.
Result<Packet, Error> parse_packet(std::span<const std::uint8_t> bytes);
