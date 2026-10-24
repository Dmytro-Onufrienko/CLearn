## Direction

A free block holds no data, so its first bytes can serve as a pointer to the next free one — that is why the `union` has a `next` field.

## Key idea

`pool_init` chains the blocks 0 → 1 → 2 → 3 → NULL; `free` points at block 0.

## Near solution

Allocating takes the head of the list: `Block *b = p->free; p->free = b->next;`. Freeing puts it back on the head: `b->next = p->free; p->free = b;`.
