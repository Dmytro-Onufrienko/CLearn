#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <optional>
#include <clearn.h>

#include "baro.hpp"

class ScriptedBarometer : public Barometer {
public:
    std::optional<double> read_pa() override {
        ++reads;
        char word[32];
        if (std::scanf("%31s", word) != 1 || std::strcmp(word, "fail") == 0) return std::nullopt;
        return std::strtod(word, nullptr);
    }
    int reads = 0;
};

int main() {
    ScriptedBarometer baro;
    AltitudeEstimator estimator(baro);
    clearn_measure_begin();
    for (;;) {
        int c = std::getchar();
        while (c == ' ' || c == '\n') c = std::getchar();
        if (c == EOF) break;
        std::ungetc(c, stdin);
        auto alt = estimator.update();
        if (alt) std::printf("%.1f m\n", *alt);
        else std::puts("no data");
    }
    clearn_measure_end();
    std::printf("readings %d\n", baro.reads);
}
