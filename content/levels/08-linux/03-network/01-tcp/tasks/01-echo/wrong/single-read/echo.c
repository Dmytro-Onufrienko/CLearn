#include <sys/socket.h>
#include <unistd.h>

ssize_t echo_once(int listen_fd) {
    int c = accept(listen_fd, NULL, NULL);
    char buf[512];
    ssize_t n = read(c, buf, sizeof buf);
    if (n > 0) write(c, buf, (size_t)n);
    close(c);
    return n;
}
