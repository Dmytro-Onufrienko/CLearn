#include <errno.h>
#include <poll.h>
#include <sys/socket.h>
#include <unistd.h>

static int write_all(int fd, const char *p, size_t n) {
    while (n > 0) {
        ssize_t w = write(fd, p, n);
        if (w <= 0) return -1;
        p += w;
        n -= (size_t)w;
    }
    return 0;
}

int serve(int listen_fd, int clients) {
    struct pollfd p[17];
    int n = 1, accepted = 0, open = 0, total = 0;
    p[0].fd = listen_fd;
    p[0].events = POLLIN;
    while (accepted < clients || open > 0) {
        if (poll(p, (nfds_t)n, -1) < 0) {
            if (errno == EINTR) continue;
            return -1;
        }
        if ((p[0].revents & POLLIN) && accepted < clients) {
            int c = accept(listen_fd, NULL, NULL);
            if (c >= 0) {
                p[n].fd = c;
                p[n].events = POLLIN;
                p[n].revents = 0;
                n++;
                accepted++;
                open++;
            }
        }
        for (int i = 1; i < n; i++) {
            if (!(p[i].revents & (POLLIN | POLLHUP | POLLERR))) continue;
            char buf[512];
            ssize_t r = read(p[i].fd, buf, sizeof buf);
            if (r <= 0) {
                close(p[i].fd);
                p[i] = p[--n];
                i--;
                open--;
                continue;
            }
            if (write_all(p[i].fd, buf, (size_t)r) == 0) total += (int)r;
        }
    }
    return total;
}
