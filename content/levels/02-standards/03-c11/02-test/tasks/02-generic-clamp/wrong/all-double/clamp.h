#ifndef CLAMP_H
#define CLAMP_H

static inline double clamp_double(double v, double lo, double hi) { return v < lo ? lo : v > hi ? hi : v; }

#define CLAMP(x, lo, hi) clamp_double((x), (lo), (hi))

#endif
