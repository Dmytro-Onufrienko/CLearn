#include <errno.h>

#include "sys.h"

ssize_t write_all(int fd, const void *buf, size_t n) {
    return sys_write(fd, buf, n);
}
