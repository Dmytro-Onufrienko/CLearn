#include <stddef.h>

#include "pool.h"

void pool_init(Pool *p) {
    for (size_t i = 0; i + 1 < POOL_BLOCKS; i++) p->blocks[i].next = &p->blocks[i + 1];
    p->blocks[POOL_BLOCKS - 1].next = NULL;
    p->free = &p->blocks[0];
    p->available = POOL_BLOCKS;
}

void *pool_alloc(Pool *p) {
    Block *b = p->free;
    if (!b) return NULL;
    p->free = b->next;
    p->available--;
    return b;
}

void pool_free(Pool *p, void *block) {
    if (!block) return;
    Block *b = block;
    b->next = p->free;
    p->free = b;
    p->available++;
}

size_t pool_available(const Pool *p) {
    return p->available;
}
