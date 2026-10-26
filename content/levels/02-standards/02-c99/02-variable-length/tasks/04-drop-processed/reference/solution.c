#include <stdint.h>
#include <string.h>

size_t drop_front(int16_t *buf, size_t len, size_t k) {
    if (k >= len) return 0;
    memmove(buf, buf + k, (len - k) * sizeof *buf);
    return len - k;
}
