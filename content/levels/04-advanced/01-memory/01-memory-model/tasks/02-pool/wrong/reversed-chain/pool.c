#include <stddef.h>

#include "pool.h"

void pool_init(Pool *p) {
    p->free = NULL;
    for (size_t i = 0; i < POOL_BLOCKS; i++) {
        p->blocks[i].next = p->free;
        p->free = &p->blocks[i];
    }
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
