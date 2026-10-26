#ifndef LIMITS_OF_H
#define LIMITS_OF_H

#include <limits.h>

#define MAX_OF(x) _Generic((x), int: INT_MAX)
#define MIN_OF(x) _Generic((x), int: INT_MIN)

#endif
