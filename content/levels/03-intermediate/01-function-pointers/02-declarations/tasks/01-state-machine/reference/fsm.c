#include "fsm.h"

static State idle(char e);
static State armed(char e);
static State flying(char e);
static State landing(char e);
static State failsafe(char e);

#define TO(fn, name) ((State){ fn, name })

static State idle(char e) {
    if (e == 'A') return TO(armed, "ARMED");
    if (e == 'E') return TO(failsafe, "FAILSAFE");
    return TO(idle, "IDLE");
}

static State armed(char e) {
    if (e == 'T') return TO(flying, "FLYING");
    if (e == 'D') return TO(idle, "IDLE");
    if (e == 'E') return TO(failsafe, "FAILSAFE");
    return TO(armed, "ARMED");
}

static State flying(char e) {
    if (e == 'L') return TO(landing, "LANDING");
    if (e == 'E') return TO(failsafe, "FAILSAFE");
    return TO(flying, "FLYING");
}

static State landing(char e) {
    if (e == 'G') return TO(idle, "IDLE");
    if (e == 'E') return TO(failsafe, "FAILSAFE");
    return TO(landing, "LANDING");
}

static State failsafe(char e) {
    (void)e;
    return TO(failsafe, "FAILSAFE");
}

State start(void) {
    return TO(idle, "IDLE");
}
