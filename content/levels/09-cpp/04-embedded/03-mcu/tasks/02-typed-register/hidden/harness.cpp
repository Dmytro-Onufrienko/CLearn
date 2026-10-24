#include <array>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <utility>
#include <clearn.h>

#include "reg.hpp"

static_assert(Field<4, 3>::mask == 0x70u);
static_assert(Field<0, 32>::mask == 0xFFFFFFFFu);
static_assert(Field<31, 1>::mask == 0x80000000u);
static_assert(Field<4, 3>::set(0xFFFFFFFFu, 0) == 0xFFFFFF8Fu, "set clears the old bits");
static_assert(Field<4, 3>::set(0, 0xFF) == 0x70u, "set cuts the value to the field");
static_assert(Field<28, 4>::get(0xA0000000u) == 0xAu);
static_assert(Field<0, 32>::get(0x12345678u) == 0x12345678u);
static_assert(set_mode<5>(0, Mode::Alternate) == 0x800u);
static_assert(get_mode<15>(0xC0000000u) == Mode::Analog);

template <unsigned... P>
constexpr auto make_setters(std::integer_sequence<unsigned, P...>) {
    return std::array<std::uint32_t (*)(std::uint32_t, Mode), sizeof...(P)>{&set_mode<P>...};
}
template <unsigned... P>
constexpr auto make_getters(std::integer_sequence<unsigned, P...>) {
    return std::array<Mode (*)(std::uint32_t), sizeof...(P)>{&get_mode<P>...};
}

int main() {
    constexpr auto setters = make_setters(std::make_integer_sequence<unsigned, 16>{});
    constexpr auto getters = make_getters(std::make_integer_sequence<unsigned, 16>{});
    const char *names[] = {"input", "output", "alternate", "analog"};
    unsigned moder;
    if (std::scanf("%x", &moder) != 1) return 1;
    char op[8], name[16];
    unsigned pin;
    clearn_measure_begin();
    while (std::scanf("%7s %u", op, &pin) == 2 && pin < 16) {
        if (std::strcmp(op, "mode") == 0) {
            if (std::scanf("%15s", name) != 1) return 1;
            unsigned m = 0;
            while (m < 3 && std::strcmp(names[m], name) != 0) m++;
            moder = setters[pin](moder, static_cast<Mode>(m));
            std::printf("MODER = 0x%08X\n", moder);
        } else {
            std::printf("pin %u: %s\n", pin, names[static_cast<unsigned>(getters[pin](moder))]);
        }
    }
    clearn_measure_end();
}
