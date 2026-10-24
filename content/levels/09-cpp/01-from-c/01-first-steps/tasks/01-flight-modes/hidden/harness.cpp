#include <cstdio>
#include <optional>
#include <string_view>
#include <clearn.h>

#include "modes.hpp"

static std::optional<Mode> parse(std::string_view s) {
    for (int i = 0; i <= static_cast<int>(Mode::Land); i++)
        if (to_string(static_cast<Mode>(i)) == s) return static_cast<Mode>(i);
    return std::nullopt;
}

int main() {
    char a[32], b[32];
    clearn_measure_begin();
    while (std::scanf("%31s %31s", a, b) == 2) {
        auto from = parse(a), to = parse(b);
        if (!from || !to) std::printf("%s -> %s: unknown mode\n", a, b);
        else std::printf("%s -> %s: %s\n", a, b, can_switch(*from, *to) ? "ok" : "refused");
    }
    clearn_measure_end();
}
