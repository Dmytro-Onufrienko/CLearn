#ifndef LIMITS_OF_H
#define LIMITS_OF_H

#include <limits.h>

#define MAX_OF(x) _Generic((x),               \
    signed char: SCHAR_MAX,                     \
    unsigned char: UCHAR_MAX,                   \
    short: SHRT_MAX,                            \
    unsigned short: USHRT_MAX,                  \
    int: INT_MAX,                               \
    unsigned: UINT_MAX,                         \
    long: LONG_MAX,                             \
    unsigned long: ULONG_MAX,                   \
    long long: LLONG_MAX,                       \
    unsigned long long: ULLONG_MAX)

#define MIN_OF(x) _Generic((x),               \
    signed char: SCHAR_MIN,                     \
    unsigned char: 0,                           \
    short: SHRT_MIN,                            \
    unsigned short: 0,                          \
    int: INT_MIN,                               \
    unsigned: 0,                                \
    long: LONG_MIN,                             \
    unsigned long: 0,                           \
    long long: LLONG_MIN,                       \
    unsigned long long: 0)

#endif
