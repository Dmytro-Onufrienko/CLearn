---
title: "Лінійний алокатор"
---

Заголовок `arena.h` (його не змінюй):

```c
typedef struct {
    unsigned char *base;
    size_t size, used;
} Arena;

void arena_init(Arena *a, void *buffer, size_t size);
void *arena_alloc(Arena *a, size_t size, size_t align);
void arena_reset(Arena *a);
```

Реалізуй лінійний алокатор з фіксованого буфера:

- `arena_alloc` повертає наступну вільну адресу, **вирівняну** на `align` (степінь двійки) відносно справжньої адреси в
  пам'яті, і зсуває `used` за кінець виділеного; якщо місця немає — повертає `NULL` і нічого не змінює;
- `arena_reset` звільняє все одразу.

Прихована програма використовує буфер на 64 байти, вирівняний на 16, і друкує зсув кожного виділення від початку.

```
4
A 1 1
A 4 4
A 8 8
U
```

Відповідь:

```
0
4
8
used 16
```
