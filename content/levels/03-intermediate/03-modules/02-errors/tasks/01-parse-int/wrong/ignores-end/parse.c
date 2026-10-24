#include <errno.h>
#include <stdlib.h>

#include "parse.h"

int parse_int32(const char *s, int32_t *out) {
    char *end;
    errno = 0;
    long v = strtol(s, &end, 10);
    if (end == s) return PARSE_EMPTY;
    if (errno == ERANGE || v < INT32_MIN || v > INT32_MAX) return PARSE_RANGE;
    *out = (int32_t)v;
    return PARSE_OK;
}
