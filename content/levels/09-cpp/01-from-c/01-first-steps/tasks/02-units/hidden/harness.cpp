#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <clearn.h>

#include "units.hpp"

int main() {
    char op[16];
    clearn_measure_begin();
    while (std::scanf("%15s", op) == 1) {
        char text[32];
        if (std::strcmp(op, "clamp") == 0) {
            double v, lo, hi;
            if (std::scanf("%lf %lf %lf", &v, &lo, &hi) != 3) return 1;
            Meters alt{v};
            clamp(alt, Meters{lo}, Meters{hi});
            std::printf("clamped: %.2f m\n", alt.value);
        } else if (std::scanf("%31s", text) == 1) {
            double v = std::strtod(text, nullptr);
            if (op[0] == 'f') std::printf("%s ft = %.2f m\n", text, convert(Feet{v}).value);
            else std::printf("%s m = %.2f ft\n", text, convert(Meters{v}).value);
        }
    }
    clearn_measure_end();
}
