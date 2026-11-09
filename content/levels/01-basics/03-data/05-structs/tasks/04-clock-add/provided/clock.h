#ifndef CLOCK_H
#define CLOCK_H

typedef struct {
    int h, m, s;
} Clock;

Clock clock_add(Clock t, int seconds);

#endif
