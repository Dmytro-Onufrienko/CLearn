#include <stdint.h>
#include <stdio.h>

#include "mavparse.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    static MavParser p;
    mav_init(&p);
    for (int i = 0; i < n; i++) {
        unsigned v;
        if (scanf("%x", &v) != 1) return 1;
        if (mav_feed(&p, (uint8_t)v)) printf("msg %u seq %u sys %u len %u\n", p.msg.msgid, p.msg.seq, p.msg.sysid, p.msg.len);
    }
    printf("received %lu crc_errors %lu unknown %lu lost %lu\n", (unsigned long)p.received, (unsigned long)p.crc_errors, (unsigned long)p.unknown, (unsigned long)p.lost);
    return 0;
}
