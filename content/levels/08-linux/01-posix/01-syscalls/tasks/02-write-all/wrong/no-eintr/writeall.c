#include <errno.h>

#include "sys.h"

ssize_t write_all(int fd, const void *buf, size_t n) {
    size_t done = 0;
    while (done < n) {
        ssize_t w = sys_write(fd, (const char *)buf + done, n - done);
        if (w < 0) return -1;
        done += (size_t)w;
    }
    return (ssize_t)n;
}
