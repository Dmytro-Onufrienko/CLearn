#include "commands.h"

static const Handler TABLE[CMD_COUNT] = {
    [CMD_STATUS] = cmd_status,
    [CMD_ARM] = cmd_arm,
    [CMD_DISARM] = cmd_disarm,
    [CMD_THROTTLE] = cmd_throttle,
};

int dispatch(unsigned code, int arg) {
    if (code >= CMD_COUNT) return -1;
    return TABLE[code](arg);
}
