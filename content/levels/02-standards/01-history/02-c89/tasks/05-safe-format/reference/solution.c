#include <stdio.h>
#include <string.h>

int format_version(char *buf, size_t cap, unsigned major, unsigned minor, unsigned patch) {
    char tmp[40];   /* "v" + 3 * 10 digits + 2 dots + '\0' = 34 at most */
    int len = sprintf(tmp, "v%u.%u.%u", major, minor, patch);
    if ((size_t)len + 1 > cap) return -1;
    memcpy(buf, tmp, (size_t)len + 1);
    return len;
}
