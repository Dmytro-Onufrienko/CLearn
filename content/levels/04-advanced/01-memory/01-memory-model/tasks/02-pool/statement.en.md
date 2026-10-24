---
title: "A block pool"
---

The header `pool.h` (do not change it):

```c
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
void *pool_alloc(Pool *p);
void pool_free(Pool *p, void *block);   /* NULL is allowed */
size_t pool_available(const Pool *p);
```

Implement a pool of equal-size blocks with a **free list** kept inside the free blocks themselves:

- after `pool_init` blocks are handed out in the order 0, 1, 2, 3;
- a freed block is handed out first (the last freed comes first);
- when no block is free, `pool_alloc` returns `NULL`;
- each operation is O(1).

A hidden program runs `A`, `F number`, `N` and prints the number of the block handed out, `null` or the number of free
blocks.

```
6
A
A
F 0
A
A
N
```

Answer:

```
0
1
freed 0
0
2
available 1
```
