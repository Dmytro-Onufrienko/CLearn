#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <unistd.h>

#include <signal.h>

#include "relay.h"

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

static int read_line(int fd, char *buf, int cap) {
    int n = 0;
    char c;
    while (read(fd, &c, 1) == 1) {
        if (c == '\n') {
            buf[n] = '\0';
            return n;
        }
        if (n < cap - 1) buf[n++] = c;
    }
    buf[n] = '\0';
    return -1;
}

static void expect_line(int fd, const char *name) {
    char got[200];
    if (read_line(fd, got, sizeof got) >= 0) printf("%s: %s\n", name, got);
    else printf("%s: connection closed\n", name);
}

static void driver(const struct sockaddr_in *udp_addr, const struct sockaddr_in *tcp_addr) {
    int tx = socket(AF_INET, SOCK_DGRAM, 0);
    int fd[8], n = 0;
    char name[8][16];
    long highest = -1;
    char line[200];
    while (fgets(line, sizeof line, stdin)) {
        line[strcspn(line, "\n")] = '\0';
        char cmd[16];
        int off = 0;
        if (sscanf(line, "%15s %n", cmd, &off) != 1) continue;
        if (strcmp(cmd, "connect") == 0 && n < 8) {
            sscanf(line + off, "%15s", name[n]);
            fd[n] = socket(AF_INET, SOCK_STREAM, 0);
            if (connect(fd[n], (const struct sockaddr *)tcp_addr, sizeof *tcp_addr) != 0) _exit(1);
            expect_line(fd[n], name[n]);
            n++;
        } else if (strcmp(cmd, "packet") == 0 || strcmp(cmd, "corrupt") == 0) {
            unsigned long seq;
            int toff = 0;
            if (sscanf(line + off, "%lu %n", &seq, &toff) != 1) continue;
            const char *text = line + off + toff;
            size_t len = strlen(text);
            if (len > 64) len = 64;
            unsigned char pkt[80] = { (unsigned char)(seq >> 24), (unsigned char)(seq >> 16), (unsigned char)(seq >> 8), (unsigned char)seq };
            memcpy(pkt + 4, text, len);
            unsigned char x = 0;
            for (size_t i = 0; i < len + 4; i++) x ^= pkt[i];
            int good = cmd[0] == 'p';
            pkt[len + 4] = good ? x : (unsigned char)(x ^ 0x5A);
            sendto(tx, pkt, len + 5, 0, (const struct sockaddr *)udp_addr, sizeof *udp_addr);
            if (good && (long)seq > highest) {
                highest = (long)seq;
                for (int i = 0; i < n; i++) expect_line(fd[i], name[i]);
            }
        } else if (strcmp(cmd, "stop") == 0) {
            kill(getppid(), SIGTERM);
            for (int i = 0; i < n; i++) {
                char got[200], c;
                if (read_line(fd[i], got, sizeof got) >= 0) printf("%s: %s\n", name[i], got);
                else printf("%s: closed without BYE\n", name[i]);
                printf("%s: %s\n", name[i], read(fd[i], &c, 1) == 0 ? "closed" : "still open");
            }
            break;
        }
    }
    fflush(stdout);
    _exit(0);
}

int main(void) {
    struct sockaddr_in udp_addr, tcp_addr;
    int udp = listen_any(&udp_addr, SOCK_DGRAM);
    int srv = listen_any(&tcp_addr, SOCK_STREAM);
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        close(udp);
        close(srv);
        driver(&udp_addr, &tcp_addr);
    }
    int rc = relay(udp, srv);
    waitpid(pid, NULL, 0);
    printf("relay returned %d\n", rc);
    return 0;
}
