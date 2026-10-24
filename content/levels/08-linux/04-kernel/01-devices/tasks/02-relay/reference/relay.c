#include <errno.h>
#include <poll.h>
#include <signal.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

#include "relay.h"

#define MAX_CLIENTS 8

static volatile sig_atomic_t stop_requested;

static void on_term(int sig) {
    (void)sig;
    stop_requested = 1;
}

static void send_all(int fd, const char *p, size_t n) {
    while (n > 0) {
        ssize_t w = write(fd, p, n);
        if (w < 0 && errno == EINTR) continue;
        if (w <= 0) return;
        p += w;
        n -= (size_t)w;
    }
}

int relay(int udp_fd, int listen_fd) {
    struct sigaction sa;
    memset(&sa, 0, sizeof sa);
    sa.sa_handler = on_term;
    sigemptyset(&sa.sa_mask);
    sigaction(SIGTERM, &sa, NULL);

    int clients[MAX_CLIENTS], count = 0;
    char state[128];
    int state_len = snprintf(state, sizeof state, "STATE none\n");
    long highest = -1;
    unsigned received = 0, lost = 0, stale = 0, bad = 0;

    while (!stop_requested) {
        struct pollfd p[2] = { { .fd = udp_fd, .events = POLLIN }, { .fd = listen_fd, .events = POLLIN } };
        if (poll(p, 2, 100) <= 0) continue;   /* a timeout or EINTR: check the flag again */
        if (p[1].revents & POLLIN) {
            int c = accept(listen_fd, NULL, NULL);
            if (c >= 0 && count < MAX_CLIENTS) {
                clients[count++] = c;
                send_all(c, state, (size_t)state_len);
            } else if (c >= 0) {
                close(c);
            }
        }
        if (p[0].revents & POLLIN) {
            unsigned char pkt[128];
            ssize_t n = recv(udp_fd, pkt, sizeof pkt, 0);
            if (n < 0) continue;
            unsigned char x = 0;
            for (ssize_t i = 0; i < n; i++) x ^= pkt[i];
            if (n < 5 || x != 0) {
                bad++;
                continue;
            }
            uint32_t seq = (uint32_t)pkt[0] << 24 | (uint32_t)pkt[1] << 16 | (uint32_t)pkt[2] << 8 | pkt[3];
            if ((long)seq <= highest) {
                stale++;
                continue;
            }
            if (highest >= 0) lost += (unsigned)((long)seq - highest - 1);
            highest = (long)seq;
            received++;
            state_len = snprintf(state, sizeof state, "STATE %lu %.*s\n", (unsigned long)seq, (int)(n - 5), (const char *)pkt + 4);
            for (int i = 0; i < count; i++) send_all(clients[i], state, (size_t)state_len);
        }
    }

    char bye[96];
    int bye_len = snprintf(bye, sizeof bye, "BYE received %u lost %u stale %u bad %u\n", received, lost, stale, bad);
    for (int i = 0; i < count; i++) {
        send_all(clients[i], bye, (size_t)bye_len);
        close(clients[i]);
    }
    return 0;
}
