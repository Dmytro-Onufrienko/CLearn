#include <stdio.h>
#include <string.h>

int format_version(char *buf, size_t cap, unsigned major, unsigned minor, unsigned patch) {
    int len = sprintf(buf, "v%u.%u.%u", major, minor, patch);
    if ((size_t)len + 1 > cap) return -1;
    return len;
}
