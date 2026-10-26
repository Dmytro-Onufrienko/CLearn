#include <inttypes.h>
#include <stdbool.h>
#include <stdio.h>

enum subsystem { SYS_GPS, SYS_IMU, SYS_BARO, SYS_MAG, SYS_RADIO, SYS_BATTERY, SYS_MOTORS, SYS_COUNT };

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    /* for each mask: GO, GO warn: <names> or NO-GO: <names> */
    return 0;
}
