#include <stdint.h>
#include <stdio.h>

#include "replay.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    Replay r;
    replay_init(&r);
    for (int i = 0; i < q; i++) {
        unsigned long seq;
        if (scanf("%lu", &seq) != 1) return 1;
        printf("%lu %s\n", seq, replay_accept(&r, (uint32_t)seq) ? "ok" : "reject");
    }
    return 0;
}
