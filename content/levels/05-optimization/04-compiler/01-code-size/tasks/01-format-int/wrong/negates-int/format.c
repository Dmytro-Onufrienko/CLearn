#include <stddef.h>
#include <stdint.h>

size_t format_int(int32_t v, char *buf) {
    char tmp[10];
    size_t k = 0, len = 0;
    if (v < 0) {
        buf[len++] = '-';
        v = (int32_t)(0u - (uint32_t)v);
    }
    do {
        int d = v % 10;
        tmp[k++] = (char)('0' + (d < 0 ? -d : d));
        v /= 10;
    } while (v > 0);
    while (k > 0) buf[len++] = tmp[--k];
    buf[len] = '\0';
    return len;
}
