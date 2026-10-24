#include <stdbool.h>
#include <stdint.h>
#include <sys/socket.h>

#include "udp.h"

void udp_collect(int fd, UdpStats *st) {
    st->received = st->duplicates = st->reordered = st->lost = 0;
    /* recv until UDP_END */
}
