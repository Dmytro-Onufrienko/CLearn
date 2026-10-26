#include <stdio.h>
#include <string.h>

int format_version(char *buf, size_t cap, unsigned major, unsigned minor, unsigned patch) {
    /* write "v<major>.<minor>.<patch>" only if it fits into cap bytes with the '\0' */
    (void)buf;
    (void)cap;
    (void)major;
    (void)minor;
    (void)patch;
    return -1;
}
