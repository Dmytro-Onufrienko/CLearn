#include <ctype.h>
#include <errno.h>
#include <stdlib.h>

#include "parse.h"

int parse_int32(const char *s, int32_t *out) {
    char *end;
    errno = 0;
    long v = strtol(s, &end, 10);
    if (end == s) return PARSE_EMPTY;
    int range_error = errno == ERANGE || v < INT32_MIN || v > INT32_MAX;
    while (isspace((unsigned char)*end)) end++;
    if (*end != '\0') return PARSE_GARBAGE;
    if (range_error) return PARSE_RANGE;
    *out = (int32_t)v;
    return PARSE_OK;
}
