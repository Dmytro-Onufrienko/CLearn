#include <sys/socket.h>
#include <unistd.h>

ssize_t echo_once(int listen_fd) {
    int c = accept(listen_fd, NULL, NULL);
    if (c < 0) return -1;
    char buf[512];
    ssize_t total = 0, n;
    while ((n = read(c, buf, sizeof buf)) > 0) {
        for (ssize_t off = 0; off < n;) {
            ssize_t w = write(c, buf + off, (size_t)(n - off));
            if (w < 0) {
                close(c);
                return -1;
            }
            off += w;
        }
        total += n;
    }
    close(c);
    return total;
}
