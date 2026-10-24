---
title: "A linear allocator"
---

The header `arena.h` (do not change it):

```c
typedef struct {
    unsigned char *base;
    size_t size, used;
} Arena;

void arena_init(Arena *a, void *buffer, size_t size);
void *arena_alloc(Arena *a, size_t size, size_t align);
void arena_reset(Arena *a);
```

Implement a linear allocator over a fixed buffer:

- `arena_alloc` returns the next free address **aligned** to `align` (a power of two) relative to the real address in
  memory, and moves `used` past the end of the block; if there is no room, it returns `NULL` and changes nothing;
- `arena_reset` frees everything at once.

A hidden program uses a 64-byte buffer aligned to 16 and prints the offset of each allocation from the start.

```
4
A 1 1
A 4 4
A 8 8
U
```

Answer:

```
0
4
8
used 16
```
