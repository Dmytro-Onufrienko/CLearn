#include <errno.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

#include "sys.h"

ssize_t write_all(int fd, const void *buf, size_t n);

static unsigned calls;

ssize_t sys_write(int fd, const void *buf, size_t n) {
    if (++calls % 3 == 0) {
        errno = EINTR;
        return -1;
    }
    return write(fd, buf, n < 5 ? n : 5);
}

int main(void) {
    char line[128];
    long results[16];
    int q = 0;
    while (q < 16 && fgets(line, sizeof line, stdin)) results[q++] = (long)write_all(1, line, strlen(line));
    results[q++] = (long)write_all(-1, "x", 1);
    printf("returned");
    for (int i = 0; i < q; i++) printf(" %ld", results[i]);
    printf("\n");
    return 0;
}
