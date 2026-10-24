#include <stdint.h>
#include <stdio.h>

#include "pid.h"

int main(void) {
    long kp, ki, kd, lo, hi;
    int steps;
    if (scanf("%ld %ld %ld %ld %ld %d", &kp, &ki, &kd, &lo, &hi, &steps) != 6) return 1;
    Pid p;
    pid_init(&p, (int32_t)kp, (int32_t)ki, (int32_t)kd, (int32_t)lo, (int32_t)hi);
    int32_t y = 0;
    for (int k = 0; k < steps; k++) {
        long sp;
        if (scanf("%ld", &sp) != 1) return 1;
        int32_t u = pid_step(&p, (int32_t)sp, y);
        y += (u - y) / 4;   /* the plant */
        printf("%ld %ld\n", (long)u, (long)y);
    }
    return 0;
}
