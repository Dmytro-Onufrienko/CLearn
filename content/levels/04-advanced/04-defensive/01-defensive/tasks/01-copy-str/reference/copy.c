#include <string.h>

size_t copy_str(char *dst, size_t size, const char *src) {
    size_t len = strlen(src);
    if (size > 0) {
        size_t k = len < size - 1 ? len : size - 1;
        memcpy(dst, src, k);
        dst[k] = '\0';
    }
    return len;
}
