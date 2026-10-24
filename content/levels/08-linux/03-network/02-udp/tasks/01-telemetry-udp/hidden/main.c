#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <unistd.h>

#include <stdint.h>

#include "udp.h"

static int listen_any(struct sockaddr_in *addr, int type) {
    int fd = socket(AF_INET, type, 0);
    memset(addr, 0, sizeof *addr);
    addr->sin_family = AF_INET;
    addr->sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    addr->sin_port = 0;   /* the kernel picks a free port */
    socklen_t len = sizeof *addr;
    if (fd < 0 || bind(fd, (struct sockaddr *)addr, sizeof *addr) != 0 || getsockname(fd, (struct sockaddr *)addr, &len) != 0) exit(1);
    if (type == SOCK_STREAM && listen(fd, 8) != 0) exit(1);
    return fd;
}

static void send_seq(int fd, const struct sockaddr_in *to, uint32_t seq) {
    unsigned char pkt[16] = { (unsigned char)(seq >> 24), (unsigned char)(seq >> 16), (unsigned char)(seq >> 8), (unsigned char)seq, 'a', 'l', 't' };
    sendto(fd, pkt, 7, 0, (const struct sockaddr *)to, sizeof *to);
    usleep(200);
}

int main(void) {
    static unsigned seqs[512];
    int n = 0;
    while (n < 512 && scanf("%u", &seqs[n]) == 1) n++;
    struct sockaddr_in addr;
    int rx = listen_any(&addr, SOCK_DGRAM);
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        int tx = socket(AF_INET, SOCK_DGRAM, 0);
        for (int i = 0; i < n; i++) send_seq(tx, &addr, seqs[i]);
        send_seq(tx, &addr, UDP_END);
        _exit(0);
    }
    UdpStats st = { 99, 99, 99, 99 };
    udp_collect(rx, &st);
    waitpid(pid, NULL, 0);
    printf("received %u, duplicates %u, reordered %u, lost %u\n", st.received, st.duplicates, st.reordered, st.lost);
    return 0;
}
