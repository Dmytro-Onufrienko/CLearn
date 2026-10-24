#include <stdint.h>

#include "arena.h"

void arena_init(Arena *a, void *buffer, size_t size) {
    a->base = buffer;
    a->size = size;
    a->used = 0;
}

void *arena_alloc(Arena *a, size_t size, size_t align) {
    uintptr_t base = (uintptr_t)a->base;
    uintptr_t aligned = (base + a->used + align - 1) & ~(uintptr_t)(align - 1);
    size_t offset = (size_t)(aligned - base);
    if (offset > a->size || size > a->size - offset) return NULL;
    a->used = offset + size;
    return a->base + offset;
}

void arena_reset(Arena *a) {
    a->used = 0;
}
