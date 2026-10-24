#include "commands.h"

static const Handler TABLE[CMD_COUNT] = { cmd_arm, cmd_disarm, cmd_throttle, cmd_status };

int dispatch(unsigned code, int arg) {
    if (code >= CMD_COUNT) return -1;
    return TABLE[code](arg);
}
