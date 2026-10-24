#include <errno.h>
#include <poll.h>
#include <unistd.h>

ssize_t read_timeout(int fd, void *buf, size_t n, int ms) {
    (void)ms;
    return read(fd, buf, n);
}
