#include "packet.hpp"

Result<Packet, Error> parse_packet(std::span<const std::uint8_t> bytes) {
    using R = Result<Packet, Error>;
    return R::fail(Error::TooShort);
}
