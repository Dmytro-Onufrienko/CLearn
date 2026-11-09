#include <limits.h>
#include <stdio.h>
#include <clearn.h>
#include "messages.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    State s = { 0, 0, 0, INT_MAX, 0u, 0 };
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char kind;
        Msg m = { 0 };
        if (scanf(" %c", &kind) != 1) return 1;
        if (kind == 'G') {
            m.type = MSG_GPS;
            if (scanf("%d %d", &m.as.gps.lat_e6, &m.as.gps.lon_e6) != 2) return 1;
        } else if (kind == 'B') {
            m.type = MSG_BATTERY;
            if (scanf("%d", &m.as.millivolts) != 1) return 1;
        } else if (kind == 'S') {
            m.type = MSG_STATUS;
            if (scanf("%x", &m.as.flags) != 1) return 1;
        } else {
            if (scanf("%d %d", &m.type, &m.as.millivolts) != 2) return 1;
        }
        apply(&s, &m);
    }
    clearn_measure_end();
    if (s.has_fix) printf("fix %d %d\n", s.lat_e6, s.lon_e6);
    else puts("nofix");
    if (s.min_mv == INT_MAX) puts("battery none");
    else printf("battery %d\n", s.min_mv);
    printf("flags 0x%08X\n", s.flags);
    printf("unknown %d\n", s.unknown);
    return 0;
}
