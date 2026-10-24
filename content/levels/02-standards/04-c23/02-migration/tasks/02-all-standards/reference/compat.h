#ifndef COMPAT_H
#define COMPAT_H

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define STATIC_CHECK(cond, msg) static_assert(cond, msg)
#elif defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L
#include <stdbool.h>
#define STATIC_CHECK(cond, msg) _Static_assert(cond, msg)
#else
#include <stdbool.h>
#define COMPAT_CAT2(a, b) a##b
#define COMPAT_CAT(a, b) COMPAT_CAT2(a, b)
#define STATIC_CHECK(cond, msg) typedef char COMPAT_CAT(static_check_, __LINE__)[(cond) ? 1 : -1]
#endif

#endif
