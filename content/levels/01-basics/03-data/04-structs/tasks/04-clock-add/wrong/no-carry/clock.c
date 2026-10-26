#include "clock.h"

Clock clock_add(Clock t, int seconds) {
    t.s = (t.s + seconds) % 60;
    t.m = (t.m + seconds / 60) % 60;
    t.h = (t.h + seconds / 3600) % 24;
    return t;
}
