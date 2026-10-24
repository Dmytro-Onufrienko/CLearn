## Direction

Align the address, not the counter: `uintptr_t p = (uintptr_t)a->base + a->used;`, then round `p` up to a multiple of `align`.

## Key idea

For a power of two: `(p + align - 1) & ~(uintptr_t)(align - 1)`.

## Near solution

The new offset is `offset = aligned - base`. A check without overflow: `if (offset > a->size || size > a->size - offset) return NULL;`, then `a->used = offset + size; return a->base + offset;`.
