#include <inttypes.h>
#include <stdbool.h>
#include <stdio.h>

enum subsystem { SYS_GPS, SYS_IMU, SYS_BARO, SYS_MAG, SYS_RADIO, SYS_BATTERY, SYS_MOTORS, SYS_COUNT };

static const char *const NAMES[SYS_COUNT] = {
    [SYS_IMU] = "imu",
    [SYS_GPS] = "gps",
    [SYS_MOTORS] = "motors",
    [SYS_BARO] = "baro",
    [SYS_BATTERY] = "battery",
    [SYS_MAG] = "mag",
    [SYS_RADIO] = "radio",
};

static const bool CRITICAL[SYS_COUNT] = {
    [SYS_GPS] = true,
    [SYS_IMU] = true,
    [SYS_BATTERY] = true,
    [SYS_MOTORS] = true,
};

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        uint32_t failed;
        if (scanf("%" SCNx32, &failed) != 1) return 1;
        char line[96];
        int len = 0;
        if (failed == 0) {
            len = sprintf(line, "GO");
        } else {
            bool critical = (failed >> SYS_COUNT) != 0;
            for (int s = 0; s < SYS_COUNT; s++)
                if ((failed >> s & 1u) && CRITICAL[s]) critical = true;
            len = sprintf(line, "%s", critical ? "NO-GO:" : "GO warn:");
            for (int s = 0; s < SYS_COUNT; s++)
                if (failed >> s & 1u) len += sprintf(line + len, " %s", NAMES[s]);
            if (failed >> SYS_COUNT) len += sprintf(line + len, " unknown");
        }
        printf("%.*s\n", len, line);
    }
    return 0;
}
