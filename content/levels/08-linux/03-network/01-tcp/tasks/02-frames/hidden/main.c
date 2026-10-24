#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <unistd.h>

#include "frame.h"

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

static void put_slowly(int fd, const unsigned char *p, size_t n) {
    while (n > 0) {
        size_t k = n < 3 ? n : 3;
        if (write(fd, p, k) != (ssize_t)k) _exit(1);
        p += k;
        n -= k;
        usleep(1000);
    }
}

int main(void) {
    static char lines[16][1100];
    int count = 0;
    while (count < 16 && fgets(lines[count], sizeof lines[count], stdin)) {
        lines[count][strcspn(lines[count], "\n")] = '\0';
        count++;
    }
    struct sockaddr_in addr;
    int srv = listen_any(&addr, SOCK_STREAM);
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        int c = socket(AF_INET, SOCK_STREAM, 0);
        if (connect(c, (struct sockaddr *)&addr, sizeof addr) != 0) _exit(1);
        for (int i = 0; i < count; i++) {
            size_t len = strlen(lines[i]);
            unsigned char header[2] = { (unsigned char)(len >> 8), (unsigned char)len };
            put_slowly(c, header, 2);
            put_slowly(c, (const unsigned char *)lines[i], len);
        }
        if (send_frame(c, "bye", 3) != 0) _exit(1);
        close(c);
        _exit(0);
    }
    int s = accept(srv, NULL, NULL);
    char buf[1024];
    int n, i = 0;
    while ((n = recv_frame(s, buf, sizeof buf)) >= 0) printf("frame %d (%d bytes): %.*s\n", i++, n, n, buf);
    printf("end: %d\n", n);
    waitpid(pid, NULL, 0);
    return 0;
}
