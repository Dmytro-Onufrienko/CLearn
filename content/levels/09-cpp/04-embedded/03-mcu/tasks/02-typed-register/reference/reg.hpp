#pragma once
#include <cstdint>

template <unsigned Offset, unsigned Width>
struct Field {
    static_assert(Width > 0 && Offset + Width <= 32, "the field must fit into a 32-bit register");

    static constexpr std::uint32_t mask = (Width == 32 ? 0xFFFFFFFFu : ((1u << (Width % 32)) - 1u)) << Offset;

    static constexpr std::uint32_t get(std::uint32_t reg) { return (reg & mask) >> Offset; }
    static constexpr std::uint32_t set(std::uint32_t reg, std::uint32_t value) { return (reg & ~mask) | ((value << Offset) & mask); }
};

enum class Mode : std::uint32_t { Input = 0, Output = 1, Alternate = 2, Analog = 3 };

template <unsigned Pin>
using ModeField = Field<Pin * 2, 2>;

template <unsigned Pin>
constexpr std::uint32_t set_mode(std::uint32_t moder, Mode m) {
    static_assert(Pin < 16, "GPIO ports have pins 0..15");
    return ModeField<Pin>::set(moder, static_cast<std::uint32_t>(m));
}

template <unsigned Pin>
constexpr Mode get_mode(std::uint32_t moder) {
    static_assert(Pin < 16, "GPIO ports have pins 0..15");
    return static_cast<Mode>(ModeField<Pin>::get(moder));
}
