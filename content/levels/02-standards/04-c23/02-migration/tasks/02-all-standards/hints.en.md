## Direction

Three branches `#if __STDC_VERSION__ >= 202311L` / `#elif … >= 201112L` / `#else`.

## Key idea

The C99 fallback: `typedef char name[(cond) ? 1 : -1];`. The name must be unique for each use — glue it to `__LINE__` through two levels of macros (`##` does not expand its arguments).

## Near solution

`#define CAT2(a, b) a##b`, `#define CAT(a, b) CAT2(a, b)`, `#define STATIC_CHECK(c, m) typedef char CAT(static_check_, __LINE__)[(c) ? 1 : -1]`.
