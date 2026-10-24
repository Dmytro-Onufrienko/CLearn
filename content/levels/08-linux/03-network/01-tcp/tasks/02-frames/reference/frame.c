#include <unistd.h>

#include "frame.h"

static int write_all(int fd, const unsigned char *p, size_t n) {
    while (n > 0) {
        ssize_t w = write(fd, p, n);
        if (w <= 0) return -1;
        p += w;
        n -= (size_t)w;
    }
    return 0;
}

static int read_exact(int fd, unsigned char *p, size_t n) {
    while (n > 0) {
        ssize_t r = read(fd, p, n);
        if (r <= 0) return -1;
        p += r;
        n -= (size_t)r;
    }
    return 0;
}

int send_frame(int fd, const void *data, uint16_t len) {
    unsigned char header[2] = { (unsigned char)(len >> 8), (unsigned char)len };
    if (write_all(fd, header, 2) != 0) return -1;
    return write_all(fd, data, len);
}

int recv_frame(int fd, void *buf, size_t cap) {
    unsigned char header[2];
    if (read_exact(fd, header, 2) != 0) return -1;
    size_t len = (size_t)header[0] << 8 | header[1];
    if (len > cap) return -2;
    if (read_exact(fd, buf, len) != 0) return -1;
    return (int)len;
}
