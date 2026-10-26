#ifndef CLAMP_H
#define CLAMP_H

static inline int clamp_int(int v, int lo, int hi) { return v < lo ? lo : v > hi ? hi : v; }
static inline unsigned clamp_uint(unsigned v, unsigned lo, unsigned hi) { return v < lo ? lo : v > hi ? hi : v; }
static inline long long clamp_llong(long long v, long long lo, long long hi) { return v < lo ? lo : v > hi ? hi : v; }
static inline double clamp_double(double v, double lo, double hi) { return v < lo ? lo : v > hi ? hi : v; }

#define CLAMP(x, lo, hi) _Generic((x),  \
    int: clamp_int,                       \
    unsigned: clamp_uint,                 \
    long long: clamp_llong,               \
    double: clamp_double)((x), (lo), (hi))

#endif
