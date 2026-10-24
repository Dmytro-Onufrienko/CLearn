#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <unistd.h>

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

int serve(int listen_fd, int clients);

static int msg_client[64];
static char msg_text[64][64];

int main(void) {
    int clients, n = 0;
    if (scanf("%d", &clients) != 1 || clients < 1 || clients > 8) return 1;
    while (n < 64 && scanf("%d %63[^\n]", &msg_client[n], msg_text[n]) == 2) n++;
    struct sockaddr_in addr;
    int srv = listen_any(&addr, SOCK_STREAM);
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        int s[8];
        for (int i = 0; i < clients; i++) {
            s[i] = socket(AF_INET, SOCK_STREAM, 0);
            if (connect(s[i], (struct sockaddr *)&addr, sizeof addr) != 0) _exit(1);
        }
        for (int m = 0; m < n; m++) {
            int c = msg_client[m];
            size_t len = strlen(msg_text[m]);
            if (write(s[c], msg_text[m], len) != (ssize_t)len) _exit(1);
            char buf[64];
            size_t got = 0;
            while (got < len) {
                ssize_t r = read(s[c], buf + got, len - got);
                if (r <= 0) _exit(1);
                got += (size_t)r;
            }
            printf("client %d: %.*s\n", c, (int)len, buf);
        }
        for (int i = 0; i < clients; i++) close(s[i]);
        fflush(stdout);
        _exit(0);
    }
    int total = serve(srv, clients);
    waitpid(pid, NULL, 0);
    printf("echoed %d bytes\n", total);
    return 0;
}
