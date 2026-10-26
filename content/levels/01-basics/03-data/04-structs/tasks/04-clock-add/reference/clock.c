#include "clock.h"

Clock clock_add(Clock t, int seconds) {
    long long x = (t.h * 3600LL + t.m * 60 + t.s + seconds) % 86400;
    Clock r = { (int)(x / 3600), (int)(x % 3600 / 60), (int)(x % 60) };
    return r;
}
