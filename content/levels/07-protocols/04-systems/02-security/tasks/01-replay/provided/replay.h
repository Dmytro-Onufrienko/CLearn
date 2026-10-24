#ifndef REPLAY_H
#define REPLAY_H

#include <stdbool.h>
#include <stdint.h>

#define REPLAY_WINDOW 64

typedef struct {
    uint32_t highest;   /* the largest accepted number */
    uint64_t window;    /* bit i: number highest - i was accepted */
    bool any;           /* false until the first accepted number */
} Replay;

void replay_init(Replay *r);
bool replay_accept(Replay *r, uint32_t seq);

#endif
