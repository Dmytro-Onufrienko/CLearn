#include <stddef.h>
#include <stdint.h>

size_t format_int(int32_t v, char *buf) {
    char tmp[10];
    size_t k = 0, len = 0;
    uint32_t u = v < 0 ? 0u - (uint32_t)v : (uint32_t)v;
    do {
        tmp[k++] = (char)('0' + u % 10);
        u /= 10;
    } while (u);
    if (v < 0) buf[len++] = '-';
    while (k > 0) buf[len++] = tmp[--k];
    buf[len] = '\0';
    return len;
}
