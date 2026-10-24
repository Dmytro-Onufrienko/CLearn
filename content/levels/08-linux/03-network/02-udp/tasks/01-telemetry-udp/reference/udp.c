#include <stdbool.h>
#include <stdint.h>
#include <sys/socket.h>

#include "udp.h"

void udp_collect(int fd, UdpStats *st) {
    bool seen[1024] = { false };
    long smallest = -1, largest = -1;
    st->received = st->duplicates = st->reordered = st->lost = 0;
    for (;;) {
        unsigned char pkt[64];
        ssize_t n = recv(fd, pkt, sizeof pkt, 0);
        if (n < 4) continue;
        uint32_t seq = (uint32_t)pkt[0] << 24 | (uint32_t)pkt[1] << 16 | (uint32_t)pkt[2] << 8 | pkt[3];
        if (seq == UDP_END) break;
        if (seq >= 1024) continue;
        if (seen[seq]) {
            st->duplicates++;
            continue;
        }
        if ((long)seq < largest) st->reordered++;
        seen[seq] = true;
        st->received++;
        if (smallest < 0 || (long)seq < smallest) smallest = seq;
        if ((long)seq > largest) largest = seq;
    }
    if (st->received > 0) st->lost = (unsigned)(largest - smallest + 1) - st->received;
}
