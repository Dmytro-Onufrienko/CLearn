#include <stdio.h>
#include <clearn.h>

#include "log.h"

static void check_battery(int mv) {
    if (mv < 3500) LOG(WARN, "battery %d mV", mv);
    else LOG(INFO, "battery ok");
}

static void arm_motors(void) {
    LOG(INFO, "armed");
}

int main(void) {
    int mv;
    if (scanf("%d", &mv) != 1) return 1;
    clearn_measure_begin();
    LOG(INFO, "boot");
    check_battery(mv);
    arm_motors();
    LOG(ERROR, "%s at %d%%", "low link", 12);
    clearn_measure_end();
    return 0;
}
