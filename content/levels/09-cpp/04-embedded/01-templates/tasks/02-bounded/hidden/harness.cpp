#include <cstdint>
#include <cstdio>
#include <cstring>
#include <clearn.h>

#include "bounded.hpp"

using Throttle = Bounded<std::uint8_t, 0, 100>;
using Roll = Bounded<int, -45, 45>;

static_assert(Roll(100).value() == 45 && Roll(-100).value() == -45 && Roll().value() == -45);
static_assert(Throttle::max() == 100 && Roll::min() == -45);
static_assert(sizeof(Throttle) == 1, "a Bounded stores only its value");

int main() {
    Throttle throttle;
    Roll roll;
    char name[16], how[8];
    long long n;
    clearn_measure_begin();
    while (std::scanf("%15s %7s %lld", name, how, &n) == 3) {
        bool t = std::strcmp(name, "throttle") == 0;
        if (std::strcmp(how, "set") == 0) {
            if (t) throttle = Throttle(n);
            else roll = Roll(n);
        } else if (std::strcmp(how, "add") == 0) {
            if (t) throttle += n;
            else roll += n;
        } else {
            if (t) throttle -= n;
            else roll -= n;
        }
        std::printf("%s %d\n", name, t ? static_cast<int>(throttle.value()) : roll.value());
    }
    clearn_measure_end();
}
