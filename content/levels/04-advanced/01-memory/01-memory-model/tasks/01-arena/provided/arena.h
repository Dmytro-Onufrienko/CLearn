#ifndef ARENA_H
#define ARENA_H

#include <stddef.h>

typedef struct {
    unsigned char *base;
    size_t size, used;
} Arena;

void arena_init(Arena *a, void *buffer, size_t size);
/* The next free address aligned to align (a power of two); NULL and no change when it does not fit. */
void *arena_alloc(Arena *a, size_t size, size_t align);
void arena_reset(Arena *a);

#endif
