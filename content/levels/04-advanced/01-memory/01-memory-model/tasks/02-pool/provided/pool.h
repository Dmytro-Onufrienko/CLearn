#ifndef POOL_H
#define POOL_H

#include <stddef.h>

#define POOL_BLOCK 16
#define POOL_BLOCKS 4

typedef union Block {
    union Block *next;                 /* while free: the next free block */
    unsigned char bytes[POOL_BLOCK];   /* while allocated: user data */
} Block;

typedef struct {
    Block blocks[POOL_BLOCKS];
    Block *free;
    size_t available;
} Pool;

void pool_init(Pool *p);
void *pool_alloc(Pool *p);              /* NULL when no block is free */
void pool_free(Pool *p, void *block);   /* NULL is allowed */
size_t pool_available(const Pool *p);

#endif
