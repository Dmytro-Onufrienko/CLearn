#include <stdint.h>

#include "arena.h"

void arena_init(Arena *a, void *buffer, size_t size) {
    a->base = buffer;
    a->size = size;
    a->used = 0;
}

void *arena_alloc(Arena *a, size_t size, size_t align) {
    /* your code */
    return NULL;
}

void arena_reset(Arena *a) {
}
