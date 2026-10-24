#ifndef SYS_H
#define SYS_H

#include <sys/types.h>

/* Like write(2), but it may write only part of the data or fail with EINTR, as a pipe or socket under signals does. */
ssize_t sys_write(int fd, const void *buf, size_t n);

#endif
