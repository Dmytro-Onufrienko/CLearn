#include <array>
#include <cstdint>
#include <cstdio>
#include <clearn.h>

#include "packet.hpp"

static const char *name(Error e) {
    switch (e) {
    case Error::TooShort: return "too-short";
    case Error::BadHeader: return "bad-header";
    case Error::BadLength: return "bad-length";
    case Error::BadChecksum: return "bad-checksum";
    }
    return "?";
}

int main() {
    char buf[512];
    clearn_measure_begin();
    while (std::fgets(buf, sizeof buf, stdin)) {
        std::array<std::uint8_t, 64> bytes{};
        std::size_t n = 0;
        unsigned v;
        int used;
        for (char *p = buf; n < bytes.size() && std::sscanf(p, "%x%n", &v, &used) == 1; p += used) bytes[n++] = static_cast<std::uint8_t>(v);
        auto r = parse_packet(std::span<const std::uint8_t>(bytes.data(), n));
        if (!r) {
            std::printf("error %s\n", name(r.error()));
            continue;
        }
        std::printf("ok type 0x%02x len %u [", r.value().type, r.value().len);
        for (unsigned i = 0; i < r.value().len; i++) std::printf(i ? " %02x" : "%02x", r.value().payload[i]);
        std::puts("]");
    }
    clearn_measure_end();
}
