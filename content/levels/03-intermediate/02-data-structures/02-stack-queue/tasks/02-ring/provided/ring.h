#ifndef RING_H
#define RING_H

#include <stdbool.h>

#define RING_CAPACITY 4

typedef struct {
    int data[RING_CAPACITY];
    unsigned head, tail, count;
} Ring;

void ring_init(Ring *r);
/* Appends v; false (and no change) when full. */
bool ring_push(Ring *r, int v);
/* Takes the oldest element into *out; false when empty. */
bool ring_pop(Ring *r, int *out);
unsigned ring_size(const Ring *r);

#endif
