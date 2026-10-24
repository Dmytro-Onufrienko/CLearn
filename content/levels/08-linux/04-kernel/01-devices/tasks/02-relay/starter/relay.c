#include <errno.h>
#include <poll.h>
#include <signal.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

#include "relay.h"

int relay(int udp_fd, int listen_fd) {
    /* SIGTERM handler, then a poll loop over udp_fd and listen_fd */
    return 0;
}
