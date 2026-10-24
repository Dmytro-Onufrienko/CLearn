#ifndef COMMANDS_H
#define COMMANDS_H

enum command { CMD_STATUS, CMD_ARM, CMD_DISARM, CMD_THROTTLE, CMD_COUNT };

typedef int (*Handler)(int arg);

int cmd_status(int arg);
int cmd_arm(int arg);
int cmd_disarm(int arg);
int cmd_throttle(int arg);

/* Calls the handler for code with arg and returns its result; -1 for an unknown code. */
int dispatch(unsigned code, int arg);

#endif
