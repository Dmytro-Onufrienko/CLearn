#include "replay.h"

void replay_init(Replay *r) {
    r->highest = 0;
    r->window = 0;
    r->any = false;
}

bool replay_accept(Replay *r, uint32_t seq) {
    if (r->any && seq <= r->highest) return false;
    r->highest = seq;
    r->any = true;
    return true;
}
