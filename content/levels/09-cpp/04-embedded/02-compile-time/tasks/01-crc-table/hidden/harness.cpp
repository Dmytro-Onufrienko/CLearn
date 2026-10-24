#include <array>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <clearn.h>

#include "crc.hpp"

static_assert(crc8_table[0] == 0x00 && crc8_table[1] == 0x07, "the table is built at compile time");
constexpr std::array<std::uint8_t, 9> check{'1', '2', '3', '4', '5', '6', '7', '8', '9'};
static_assert(crc8(check) == 0xF4, "CRC-8 check value");

int main() {
    char buf[512];
    clearn_measure_begin();
    while (std::fgets(buf, sizeof buf, stdin)) {
        std::array<std::uint8_t, 128> bytes{};
        std::size_t n = 0;
        unsigned v;
        int used;
        for (char *p = buf; n < bytes.size() && std::sscanf(p, "%x%n", &v, &used) == 1; p += used) bytes[n++] = static_cast<std::uint8_t>(v);
        std::printf("crc 0x%02x\n", crc8(std::span<const std::uint8_t>(bytes.data(), n)));
    }
    clearn_measure_end();
}
