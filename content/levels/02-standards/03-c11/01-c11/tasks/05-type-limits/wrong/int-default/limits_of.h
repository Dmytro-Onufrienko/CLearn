#ifndef LIMITS_OF_H
#define LIMITS_OF_H

#include <limits.h>

#define MAX_OF(x) _Generic((x), unsigned: UINT_MAX, long long: LLONG_MAX, unsigned long long: ULLONG_MAX, default: INT_MAX)
#define MIN_OF(x) _Generic((x), unsigned: 0, long long: LLONG_MIN, unsigned long long: 0, default: INT_MIN)

#endif
