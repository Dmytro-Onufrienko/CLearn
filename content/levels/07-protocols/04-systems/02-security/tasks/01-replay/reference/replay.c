#include "replay.h"

void replay_init(Replay *r) {
    r->highest = 0;
    r->window = 0;
    r->any = false;
}

bool replay_accept(Replay *r, uint32_t seq) {
    if (!r->any || seq > r->highest) {
        uint32_t shift = r->any ? seq - r->highest : REPLAY_WINDOW;
        r->window = shift >= REPLAY_WINDOW ? 1 : (r->window << shift) | 1;
        r->highest = seq;
        r->any = true;
        return true;
    }
    uint32_t offset = r->highest - seq;
    if (offset >= REPLAY_WINDOW || (r->window >> offset & 1)) return false;
    r->window |= (uint64_t)1 << offset;
    return true;
}
