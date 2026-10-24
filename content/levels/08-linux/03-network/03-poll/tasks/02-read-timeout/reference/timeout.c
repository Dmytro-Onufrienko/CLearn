#include <errno.h>
#include <poll.h>
#include <unistd.h>

ssize_t read_timeout(int fd, void *buf, size_t n, int ms) {
    struct pollfd p = { .fd = fd, .events = POLLIN };
    int r;
    do r = poll(&p, 1, ms);
    while (r < 0 && errno == EINTR);
    if (r < 0) return -1;
    if (r == 0) return -2;
    return read(fd, buf, n);
}
