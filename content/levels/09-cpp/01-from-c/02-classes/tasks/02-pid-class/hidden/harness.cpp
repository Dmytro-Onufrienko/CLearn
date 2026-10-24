#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <clearn.h>

#include "pid.hpp"

int main() {
    double kp, ki, kd, lo, hi;
    if (std::scanf("%lf %lf %lf %lf %lf", &kp, &ki, &kd, &lo, &hi) != 5) return 1;
    Pid pid(kp, ki, kd, lo, hi);
    char first[32];
    clearn_measure_begin();
    while (std::scanf("%31s", first) == 1) {
        if (std::strcmp(first, "reset") == 0) {
            pid.reset();
            std::puts("reset");
            continue;
        }
        double meas, dt;
        if (std::scanf("%lf %lf", &meas, &dt) != 2) return 1;
        std::printf("%.3f\n", pid.update(std::strtod(first, nullptr), meas, dt));
    }
    clearn_measure_end();
}
