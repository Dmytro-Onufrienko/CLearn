#include <stdint.h>

#define ALPHA 32112   /* 0.98 in Q15 */

int32_t comp_filter(int32_t angle, int32_t gyro, int32_t acc_angle, int32_t dt_ms) {
    int32_t predicted = angle + gyro * dt_ms / 1000;
    return (int32_t)(((int64_t)ALPHA * predicted + (int64_t)(32768 - ALPHA) * acc_angle) >> 15);
}
