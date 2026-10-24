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

ssize_t echo_once(int listen_fd);

int main(void) {
    static char in[8192], back[8192];
    size_t n = fread(in, 1, sizeof in, stdin);
    struct sockaddr_in addr;
    int srv = listen_any(&addr, SOCK_STREAM);
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        int c = socket(AF_INET, SOCK_STREAM, 0);
        if (connect(c, (struct sockaddr *)&addr, sizeof addr) != 0) _exit(1);
        for (size_t off = 0; off < n; off += 5) {
            write(c, in + off, n - off < 5 ? n - off : 5);
            usleep(2000);
        }
        shutdown(c, SHUT_WR);
        size_t got = 0;
        ssize_t r;
        while (got < sizeof back && (r = read(c, back + got, sizeof back - got)) > 0) got += (size_t)r;
        printf("client got back %zu bytes, %s\n", got, got == n && memcmp(in, back, n) == 0 ? "identical" : "different");
        fflush(stdout);
        _exit(0);
    }
    ssize_t echoed = echo_once(srv);
    waitpid(pid, NULL, 0);
    printf("server echoed %zd bytes\n", echoed);
    return 0;
}
