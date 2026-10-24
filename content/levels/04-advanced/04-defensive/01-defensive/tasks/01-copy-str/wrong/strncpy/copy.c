#include <string.h>

size_t copy_str(char *dst, size_t size, const char *src) {
    strncpy(dst, src, size);
    return strlen(src);
}
