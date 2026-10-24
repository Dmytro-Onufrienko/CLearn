#include <stdint.h>
#include <stdio.h>

int32_t comp_filter(int32_t angle, int32_t gyro, int32_t acc_angle, int32_t dt_ms);

int main(void) {
    int n;
    long dt;
    if (scanf("%d %ld", &n, &dt) != 2) return 1;
    int32_t angle = 0;
    for (int i = 0; i < n; i++) {
        long gyro, acc;
        if (scanf("%ld %ld", &gyro, &acc) != 2) return 1;
        if (i == 0) angle = (int32_t)acc;
        angle = comp_filter(angle, (int32_t)gyro, (int32_t)acc, (int32_t)dt);
        printf(i + 1 < n ? "%ld " : "%ld\n", (long)angle);
    }
    return 0;
}
