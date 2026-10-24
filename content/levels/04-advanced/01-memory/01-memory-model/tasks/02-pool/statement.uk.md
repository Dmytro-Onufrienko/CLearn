---
title: "Пул блоків"
---

Заголовок `pool.h` (його не змінюй):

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

Реалізуй пул блоків однакового розміру зі **списком вільних**, що зберігається в самих вільних блоках:

- після `pool_init` блоки видаються в порядку 0, 1, 2, 3;
- звільнений блок видається першим (останній звільнений — першим);
- коли вільних немає, `pool_alloc` повертає `NULL`;
- кожна операція — O(1).

Прихована програма виконує `A`, `F номер`, `N` і друкує номер виданого блока, `null` або кількість вільних.

```
6
A
A
F 0
A
A
N
```

Відповідь:

```
0
1
freed 0
0
2
available 1
```
