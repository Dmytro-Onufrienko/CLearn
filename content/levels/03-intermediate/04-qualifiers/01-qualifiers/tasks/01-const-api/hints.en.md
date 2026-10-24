## Direction

Build the starter and read the error: incompatible function pointer types.

## Key idea

Functions that only read take `const int32_t *a`. `scale` writes into the array — it cannot have `const` (otherwise it will not build itself).

## Near solution

`static inline int32_t sum(const int32_t *a, size_t n)`, `static inline size_t count_above(const int32_t *a, size_t n, int32_t limit)`, `static inline void scale(int32_t *a, size_t n, int32_t k)`.
