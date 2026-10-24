#ifndef PARSE_H
#define PARSE_H

#include <stdint.h>

enum { PARSE_OK, PARSE_EMPTY, PARSE_GARBAGE, PARSE_RANGE };

/* Parses a decimal int32 with optional spaces around it and a sign; *out is changed only on PARSE_OK. */
int parse_int32(const char *s, int32_t *out);

#endif
