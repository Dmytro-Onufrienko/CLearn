#include "packet.hpp"

Result<Packet, Error> parse_packet(std::span<const std::uint8_t> bytes) {
    using R = Result<Packet, Error>;
    if (bytes.size() < 4) return R::fail(Error::TooShort);
    if (bytes[0] != 0xFE) return R::fail(Error::BadHeader);
    std::size_t len = bytes[1];
    if (len > 16 || bytes.size() != len + 4) return R::fail(Error::BadLength);
    std::uint8_t sum = 0;
    for (std::size_t i = 2; i < len + 3; i++) sum = static_cast<std::uint8_t>(sum + bytes[i]);
    if (sum != bytes[len + 3]) return R::fail(Error::BadChecksum);
    Packet p{};
    p.type = bytes[2];
    p.len = static_cast<std::uint8_t>(len);
    for (std::size_t i = 0; i < len; i++) p.payload[i] = bytes[3 + i];
    return p;
}
